import { parseSync } from 'oxc-parser'

export type 语法节点 = {
  type: string
  start: number
  end: number
  [键: string]: unknown
}

export const 含汉字 = (文本: string): boolean => /[\u3400-\u9fff]/.test(文本)

export function 是语法节点(值: unknown): 值 is 语法节点 {
  return typeof 值 === 'object' && 值 !== null && typeof (值 as { type?: unknown }).type === 'string'
}

export function 解析源文件(文件名: string, 源码: string): 语法节点 {
  const 结果 = parseSync(文件名, 源码)
  if (结果.errors.length) throw new Error(`${文件名} 解析失败：${结果.errors[0].message}`)
  return 结果.program as unknown as 语法节点
}

export function 遍历(根: 语法节点, 回调: (节点: 语法节点, 祖先: 语法节点[]) => void): void {
  const 走 = (节点: 语法节点, 祖先: 语法节点[]) => {
    回调(节点, 祖先)
    祖先.push(节点)
    for (const 键 of Object.keys(节点)) {
      if (键 === 'parent') continue
      const 值 = 节点[键]
      if (Array.isArray(值)) {
        for (const 项 of 值) if (是语法节点(项)) 走(项, 祖先)
      } else if (是语法节点(值)) {
        走(值, 祖先)
      }
    }
    祖先.pop()
  }
  走(根, [])
}

export function 建行号表(源码: string): (偏移: number) => number {
  const 行起点 = [0]
  for (let 序号 = 0; 序号 < 源码.length; 序号++) if (源码[序号] === '\n') 行起点.push(序号 + 1)
  return (偏移) => {
    let 低 = 0
    let 高 = 行起点.length - 1
    while (低 < 高) {
      const 中 = (低 + 高 + 1) >> 1
      if (行起点[中] <= 偏移) 低 = 中
      else 高 = 中 - 1
    }
    return 低 + 1
  }
}
