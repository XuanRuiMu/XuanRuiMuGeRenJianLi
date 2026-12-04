// 模型清单的唯一入口：换模型组、加模型、改上下文/思考档位，只改这个文件。
// 当前 group/magpie-2 是临时占位，等实测清单出来直接替换数组内容。
import { 网关端点 } from './模型网关配置'

export type 模型供应商 = 'openai'

export type 思考强度 = 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'

export const 思考强度顺序: 思考强度[] = ['none', 'low', 'medium', 'high', 'xhigh', 'max']

export const 默认思考强度: 思考强度 = 'high'

export interface 模型定义 {
  id: string
  名称: string
  供应商: 模型供应商
  端点: string
  思考档位: 思考强度[]
  上下文标签?: string
}

export const 模型目录: 模型定义[] = [
  {
    id: 'group/magpie-2',
    名称: '默认模型组',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
  },
]

export const 默认模型ID = 模型目录[0].id
