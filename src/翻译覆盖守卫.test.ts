import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { 遍历, 解析源文件, 建行号表, 含汉字, type 语法节点 } from './测试/语法树'

const 守卫文件 = [
  'src/功能/丝绸测试/SiChouCeShiYe.tsx',
  'src/功能/丝绸测试/SiChouZhaoSeQi.tsx',
  'src/功能/联系/WuZiQi.tsx',
  'src/组件/星空背景/星空星系场景.ts',
]

const 预设白名单 = /^(经典白丝|暗夜蓝丝|暖金丝绸|玫瑰粉丝|翡翠绿丝|极简灰丝)$/
const 字段名白名单 = new Set([
  '速度',
  '波浪振幅',
  '波浪频率',
  '丝绸频率一',
  '丝绸频率二',
  '布料尺度',
  '布料强度',
  '高光颜色',
  '高光强度',
  '阴影强度',
  '伽马',
  '柔和度',
  '色调颜色',
  '色调强度',
  '主文本',
  '次文本',
  '次要文本',
  '卡片背景',
  '卡片不透明度',
  '边框',
  '主色',
  '遮罩不透明度',
])

function 取标识符名(节点: unknown): string | undefined {
  if (typeof 节点 !== 'object' || 节点 === null) return undefined
  const 候选 = 节点 as { type?: unknown; name?: unknown }
  return 候选.type === 'Identifier' && typeof 候选.name === 'string' ? 候选.name : undefined
}

function 是模块路径(节点: 语法节点, 祖先: 语法节点[]): boolean {
  for (const 当前 of 祖先) {
    if (当前.type === 'ImportDeclaration' || 当前.type === 'TSImportType') return true
    if (当前.type === 'ExportAllDeclaration') return true
    if (当前.type === 'ExportNamedDeclaration' && 当前.source === 节点) return true
    if (当前.type === 'CallExpression' && 取标识符名(当前.callee) === 'require') return true
  }
  return false
}

function 是内部错误或日志(节点: 语法节点, 祖先: 语法节点[]): boolean {
  for (const 当前 of 祖先) {
    if (当前.type === 'ThrowStatement') return true
    if (当前.type === 'NewExpression') {
      const 构造名 = 取标识符名(当前.callee)
      if (构造名 === 'Error' || 构造名 === 'DOMException') return true
    }
    if (当前.type === 'CallExpression') {
      const 调用名 = 取标识符名(当前.callee)
      if (调用名 === 'Error' || 调用名 === 'DOMException') return true
      const 表达式 = 当前.callee as { type?: unknown; object?: unknown; property?: { name?: unknown } } | undefined
      if (表达式?.type === 'MemberExpression') {
        const 对象名 = 取标识符名(表达式.object)
        if (对象名 === 'console' || 对象名 === '日志器实例') return true
        const 实参 = 当前.arguments as unknown[] | undefined
        if (表达式.property?.name === 'add' && 实参?.[1] === 节点) return true
      }
    }
  }
  return false
}

function 取可检查文本(节点: 语法节点): string | undefined {
  if (节点.type === 'Literal' && typeof 节点.value === 'string') return 节点.value
  if (节点.type !== 'TemplateLiteral') return undefined
  const 片段 = 节点.quasis as { value?: { cooked?: string | null } }[] | undefined
  const 插值 = 节点.expressions as unknown[] | undefined
  if (!片段 || 片段.length !== 1 || (插值?.length ?? 0) > 0) return undefined
  return 片段[0].value?.cooked ?? ''
}

function 提取违例(源码: string, 文件: string): string[] {
  const 行号 = 建行号表(源码)
  const 违例: string[] = []
  遍历(解析源文件(文件, 源码), (节点, 祖先) => {
    const 文本 = 取可检查文本(节点)
    if (文本 === undefined || !含汉字(文本)) return
    if (是模块路径(节点, 祖先) || 是内部错误或日志(节点, 祖先)) return
    if (文件.endsWith('SiChouCeShiYe.tsx') && (预设白名单.test(文本) || 字段名白名单.has(文本))) return
    违例.push(`${行号(节点.start)}: ${文本.slice(0, 70)}`)
  })
  return 违例
}

describe('翻译文件优先：界面模块不得硬编码中文文案', () => {
  for (const 文件 of 守卫文件) {
    it(`${文件} 无硬编码中文字符串`, () => {
      const 源码 = fs.readFileSync(文件, 'utf-8')
      expect(提取违例(源码, 文件), '面向玩家的文字必须走翻译文件（zh-CN.json），禁止硬编码').toEqual([])
    })
  }

  it('检测器自检：硬编码文案必须抓到，模块路径与日志不得误报', () => {
    const 样例 = [
      "import 图 from './中文图示.svg'",
      'throw new Error(`中文错误`)',
      "console.log('中文日志')",
      "const 标题 = '中文标题'",
    ].join('\n')
    expect(提取违例(样例, 'src/样例.tsx')).toEqual(['4: 中文标题'])
  })

  it('丝绸测试页预设 id 均能在翻译文件解析（id 即 skillTest.presets 键名）', async () => {
    const { t } = await import('./国际化/翻译')
    const 源码 = fs.readFileSync('src/功能/丝绸测试/SiChouCeShiYe.tsx', 'utf-8')
    const 标识表 = 源码.match(/预设标识表 = \[([^\]]*)\]/)?.[1] ?? ''
    const 标识 = [...标识表.matchAll(/'([^']+)'/g)].map((匹配) => 匹配[1])
    expect(标识).toEqual(['经典白丝', '暗夜蓝丝', '暖金丝绸', '玫瑰粉丝', '翡翠绿丝', '极简灰丝'])
    for (const id of 标识) {
      expect(t(`skillTest.presets.${id}` as never), `预设「${id}」在翻译文件中缺失`).toBe(id)
    }
  })
})
