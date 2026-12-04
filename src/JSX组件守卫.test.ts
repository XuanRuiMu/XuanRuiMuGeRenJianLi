import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { 遍历, 解析源文件, 含汉字, type 语法节点 } from './测试/语法树'

const 源根 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '.')

function 收集生产tsx(相对目录: string, 累计: string[] = []): string[] {
  for (const 条目 of fs.readdirSync(path.join(源根, 相对目录), { withFileTypes: true })) {
    const 全路径 = path.join(源根, 相对目录, 条目.name)
    if (条目.isDirectory()) 收集生产tsx(path.relative(源根, 全路径), 累计)
    else if (条目.name.endsWith('.tsx') && !条目.name.endsWith('.test.tsx')) 累计.push(全路径)
  }
  return 累计
}

function 提取违例(源码: string, 文件: string): string[] {
  const 违例: string[] = []
  遍历(解析源文件(文件, 源码), (节点) => {
    if (节点.type !== 'JSXOpeningElement' && 节点.type !== 'JSXClosingElement') return
    const 名称 = 节点.name
    if (!名称 || typeof 名称 !== 'object') return
    const 标签 = 名称 as 语法节点
    if (标签.type !== 'JSXIdentifier' || typeof 标签.name !== 'string') return
    if (含汉字(标签.name)) 违例.push(`<${标签.name}>`)
  })
  return 违例
}

describe('JSX 组件标识符守卫', () => {
  it('生产源码里没有汉字命名的 JSX 组件标签', () => {
    const 违规: string[] = []
    for (const 文件 of 收集生产tsx('')) {
      const 相对 = path.relative(源根, 文件)
      for (const 违例 of 提取违例(fs.readFileSync(文件, 'utf-8'), 文件)) 违规.push(`${相对} → ${违例}`)
    }
    expect(违规, `改用拼音 PascalCase 组件名：\n${违规.join('\n')}`).toEqual([])
  })

  it('检测器自检：汉字标签必须被抓到，拼音标签不得误报', () => {
    const 样例 = 'export const 页 = () => (\n  <中文组件>\n    <YingYong />\n  </中文组件>\n)'
    expect(提取违例(样例, 'src/样例.tsx')).toEqual(['<中文组件>', '<中文组件>'])
    expect(提取违例('export const 页 = () => <YingYong 标题="x" />', 'src/样例.tsx')).toEqual([])
  })
})
