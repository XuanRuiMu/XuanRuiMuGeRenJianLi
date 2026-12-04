// 模型清单的唯一入口：换模型组、加具体模型、改上下文/思考档位，只改这个文件。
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

// 默认模型组：/model 选择器第一项；没选具体模型时一律走它。
export const 默认模型组: 模型定义 = {
  id: 'group/magpie-2',
  名称: '默认模型组',
  供应商: 'openai',
  端点: 网关端点,
  思考档位: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
}

// 具体模型：实测通过后逐条追加；选中后请求体直接发它的 id。
export const 具体模型清单: 模型定义[] = [
  // 形状参考（未实测通过前保持注释，别启用）：
  // {
  //   id: 'runcrate/zai-org/GLM-5.3',
  //   名称: 'GLM 5.3',
  //   供应商: 'openai',
  //   端点: 网关端点,
  //   思考档位: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
  //   上下文标签: 'CTX …',
  // },
]

export const 模型目录: 模型定义[] = [默认模型组, ...具体模型清单]

export const 默认模型ID = 默认模型组.id
