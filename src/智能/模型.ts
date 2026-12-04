import { 模型目录, 思考强度顺序, 默认思考强度, 默认模型ID, type 模型定义, type 思考强度 } from './模型目录'

export type { 模型定义, 模型供应商, 思考强度 } from './模型目录'

export { 思考强度顺序, 默认思考强度, 默认模型ID } from './模型目录'

export const 默认模型名称 = 模型目录[0].名称

export function 步进思考强度(当前: 思考强度, 方向: 1 | -1, 档位: 思考强度[] = 思考强度顺序): 思考强度 {
  const 下标 = 档位.indexOf(当前)
  const 基准 = 下标 === -1 ? 下标在档位内的默认值(档位) : 下标
  const 下一个 = Math.min(档位.length - 1, Math.max(0, 基准 + 方向))
  return 档位[下一个] ?? 默认思考强度
}

export function 循环思考强度(当前: 思考强度, 档位: 思考强度[] = 思考强度顺序): 思考强度 {
  const 下标 = 档位.indexOf(当前)
  const 基准 = 下标 === -1 ? 下标在档位内的默认值(档位) : 下标
  return 档位[(基准 + 1) % 档位.length] ?? 默认思考强度
}

function 下标在档位内的默认值(档位: 思考强度[]): number {
  const 默认下标 = 档位.indexOf(默认思考强度)
  return 默认下标 === -1 ? 0 : 默认下标
}

export function 模型列表(): 模型定义[] {
  return 模型目录
}

export function 解析模型(id?: string): 模型定义 {
  const 列表 = 模型列表()
  return 列表.find((模型) => 模型.id === id) ?? 列表[0]
}

export function 档位内默认强度(档位: 思考强度[]): 思考强度 {
  return 档位.includes(默认思考强度) ? 默认思考强度 : (档位[0] ?? 默认思考强度)
}

function 读取正整数环境变量(原始值: string | undefined, 默认值: number): number {
  const 解析值 = Number(原始值)
  if (原始值 === undefined || 原始值 === '') return 默认值
  if (!Number.isFinite(解析值) || 解析值 <= 0) return 默认值
  return Math.floor(解析值)
}

export const 聊天超时毫秒 = 读取正整数环境变量(import.meta.env.VITE_CHAT_TIMEOUT_MS, 30000)

const AI模型存储键 = 'xuan-ai-model'

export function 读取已选模型ID(): string {
  try {
    const 已存 = localStorage.getItem(AI模型存储键)
    if (已存 === null) return 默认模型ID
    return 模型列表().some((模型) => 模型.id === 已存) ? 已存 : 默认模型ID
  } catch {
    return 默认模型ID
  }
}

export function 持久化已选模型ID(id: string): void {
  try {
    if (!模型列表().some((模型) => 模型.id === id)) return
    localStorage.setItem(AI模型存储键, id)
  } catch {}
}
