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

// 默认模型组：/model 选择器第一项；没选具体模型时一律走它。组是赛跑，只用实测不会卡死的四档（xhigh/max 有成员 150 秒不响应）。
export const 默认模型组: 模型定义 = {
  id: 'group/magpie-4',
  名称: '默认模型组',
  供应商: 'openai',
  端点: 网关端点,
  思考档位: ['none', 'low', 'medium', 'high'],
}

// 具体模型：实测通过后逐条追加；选中后请求体直接发它的 id，是单点，上游挂了不会自动换成员。
// xingchi/gpt-6.1-sol 六项全过但单轮 301 秒，只放恋爱吧兜底池，不要加进来。
export const 具体模型清单: 模型定义[] = [
  {
    id: 'unisound/u2-flash',
    名称: 'u2-flash（unisound）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: [],
    上下文标签: '百万级',
  },
  {
    id: 'amd/DeepSeek-V4-Flash',
    名称: 'DeepSeek V4 Flash（AMD）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['low', 'high', 'max'],
    上下文标签: '百万级',
  },
  {
    id: 'opencode-zen/deepseek-v4.1-flash-free',
    名称: 'DeepSeek V4.1 Flash（OpenCode）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['low', 'high', 'max'],
    上下文标签: '312K',
  },
  {
    id: 'seek/deepseek-v4.1-flash-free',
    名称: 'DeepSeek V4.1 Flash（100M）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['low', 'high', 'max'],
    上下文标签: '200K',
  },
  {
    id: 'amd/GLM-5.3-Flash',
    名称: 'GLM-5.3 Flash（AMD）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['low', 'high', 'max'],
    上下文标签: '百万级',
  },
  {
    id: 'amd/DeepSeek-V4.1-Flash',
    名称: 'DeepSeek V4.1 Flash（AMD）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['low', 'high', 'max'],
    上下文标签: '百万级',
  },
  {
    id: 'amd/MiMo-V2.6-Flash',
    名称: 'MiMo V2.6 Flash（AMD）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: [],
    上下文标签: '百万级',
  },
  {
    id: 'numes/deepseek/deepseek-v4.1-flash:free',
    名称: 'DeepSeek V4.1 Flash（numes）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['low', 'high', 'max'],
    上下文标签: '百万级',
  },
  {
    id: 'kilo-key-ernie-5-5/baidu/ernie-5.5-flash-preview:free',
    名称: 'ERNIE 5.5 Flash（Kilo）',
    供应商: 'openai',
    端点: 网关端点,
    思考档位: ['none', 'low', 'medium', 'high'],
    上下文标签: '百万级',
  },
]

export const 模型目录: 模型定义[] = [默认模型组, ...具体模型清单]

export const 默认模型ID = 默认模型组.id
