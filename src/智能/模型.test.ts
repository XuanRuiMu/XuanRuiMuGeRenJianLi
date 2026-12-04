import { describe, it, expect } from 'vitest'
import { 具体模型清单 } from './模型目录'
import {
  模型列表,
  解析模型,
  默认模型ID,
  聊天超时毫秒,
  步进思考强度,
  循环思考强度,
  默认思考强度,
  思考强度顺序,
  读取已选模型ID,
  持久化已选模型ID,
} from './模型'

describe('模型注册表', () => {
  it('第一项是默认模型组，具体模型按清单顺序跟在后面', () => {
    const 标识 = 模型列表().map((模型) => 模型.id)
    expect(标识[0]).toBe(默认模型ID)
    expect(标识).toEqual([默认模型ID, ...具体模型清单.map((模型) => 模型.id)])
  })

  it('默认组只给四档（xhigh/max 有成员 150 秒不响应）', () => {
    expect(解析模型(默认模型ID).思考档位).toEqual(['none', 'low', 'medium', 'high'])
  })

  it('档位是每个模型各自的，不共用统一列表', () => {
    expect(解析模型('amd/DeepSeek-V4-Flash').思考档位).toEqual(['low', 'high', 'max'])
    expect(解析模型('kilo-key-ernie-5-5/baidu/ernie-5.5-flash-preview:free').思考档位).toEqual([
      'none',
      'low',
      'medium',
      'high',
    ])
    expect(解析模型('unisound/u2-flash').思考档位).toEqual([])
  })

  it('具体模型各自带上下文标签与思考档位', () => {
    for (const 模型 of 具体模型清单) {
      expect(模型.上下文标签, `${模型.id} 缺上下文标签`).toBeTruthy()
      expect(模型.上下文标签).not.toMatch(/^\d+$/)
    }
    expect(解析模型(默认模型ID).上下文标签).toBeUndefined()
    expect(解析模型('amd/MiMo-V2.6-Flash').思考档位).toEqual([])
    expect(解析模型('unisound/u2-flash').思考档位).toEqual([])
  })

  it('默认模型走 OpenAI 兼容协议', () => {
    const 默认 = 解析模型(默认模型ID)
    expect(默认.供应商).toBe('openai')
  })

  it('未知模型回退到默认模型', () => {
    expect(解析模型('not-exist-model').id).toBe(默认模型ID)
  })

  it('聊天超时毫秒默认30s且为正整数', () => {
    expect(聊天超时毫秒).toBe(30000)
  })
})

describe('已选模型 ID 持久化（外部输入白名单）', () => {
  it('localStorage 中的未知/被篡改 ID 一律回落默认模型', () => {
    localStorage.setItem('xuan-ai-model', 'evil-model-not-in-list')
    expect(读取已选模型ID()).toBe(默认模型ID)
  })

  it('白名单内的 ID 可正常读写', () => {
    持久化已选模型ID(默认模型ID)
    expect(读取已选模型ID()).toBe(默认模型ID)
  })

  it('拒绝把白名单外的 ID 写入 localStorage', () => {
    localStorage.setItem('xuan-ai-model', 默认模型ID)
    持久化已选模型ID('evil-model-not-in-list')
    expect(localStorage.getItem('xuan-ai-model')).toBe(默认模型ID)
  })

  it('存储为空时回落默认模型', () => {
    localStorage.removeItem('xuan-ai-model')
    expect(读取已选模型ID()).toBe(默认模型ID)
  })
})

describe('思考强度档位', () => {
  it('六档与 magpie 路由组报出的 none/low/medium/high/xhigh/max 一致', () => {
    expect(思考强度顺序).toEqual(['none', 'low', 'medium', 'high', 'xhigh', 'max'])
  })

  it('默认强度为 high', () => {
    expect(默认思考强度).toBe('high')
  })

  it('步进在两端钳制不循环', () => {
    expect(步进思考强度('none', -1)).toBe('none')
    expect(步进思考强度('none', 1)).toBe('low')
    expect(步进思考强度('medium', 1)).toBe('high')
    expect(步进思考强度('max', 1)).toBe('max')
    expect(步进思考强度('max', -1)).toBe('xhigh')
  })

  it('循环按 none→low→medium→high→xhigh→max→none 轮换', () => {
    expect(循环思考强度('none')).toBe('low')
    expect(循环思考强度('low')).toBe('medium')
    expect(循环思考强度('medium')).toBe('high')
    expect(循环思考强度('high')).toBe('xhigh')
    expect(循环思考强度('xhigh')).toBe('max')
    expect(循环思考强度('max')).toBe('none')
  })
})
