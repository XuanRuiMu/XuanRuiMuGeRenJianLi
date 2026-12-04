import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const 假默认组 = {
  id: 'group/默认组',
  名称: '默认模型组',
  供应商: 'openai' as const,
  端点: '/api/ai/deepseek',
  思考档位: ['none', 'low', 'medium', 'high', 'xhigh', 'max'] as const,
}

const 假具体模型 = {
  id: 'test/具体模型',
  名称: '具体模型示例',
  供应商: 'openai' as const,
  端点: '/api/ai/deepseek',
  思考档位: ['low', 'high'] as const,
  上下文标签: 'CTX 示例',
}

vi.mock('./模型目录', () => ({
  模型目录: [假默认组, 假具体模型],
  具体模型清单: [假具体模型],
  默认模型组: 假默认组,
  默认模型ID: 假默认组.id,
  思考强度顺序: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
  默认思考强度: 'high',
}))

const { 发送聊天消息 } = await import('./聊天服务')
const { 模型列表, 解析模型 } = await import('./模型')
const { useYingYongZhuangTai } = await import('../状态/应用状态仓库')

const 模拟请求 = vi.fn()

describe('模型目录两层级：默认组 + 具体模型', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', 模拟请求)
    模拟请求.mockResolvedValue({ ok: true, json: async () => ({ choices: [{ message: { content: '正文' } }] }) })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  it('第一项永远是默认模型组，具体模型排在后面', () => {
    expect(模型列表()[0].id).toBe(假默认组.id)
    expect(
      模型列表()
        .slice(1)
        .map((模型) => 模型.id)
    ).toContain(假具体模型.id)
  })

  it('选具体模型时请求体发的是它的 id，不是默认组', async () => {
    useYingYongZhuangTai.setState({ AI模型: 假具体模型.id, AI思考强度: 'low' })

    await 发送聊天消息([{ role: 'user', content: '你好' }])

    const 调用参数 = 模拟请求.mock.calls[0] as [string, RequestInit]
    const 主体 = JSON.parse((调用参数[1].body as string) ?? '{}')
    expect(调用参数[0]).toBe(假具体模型.端点)
    expect(主体.model).toBe(假具体模型.id)
    expect(主体.reasoning_effort).toBe('low')
  })

  it('选默认组时请求体发默认组的 id', async () => {
    useYingYongZhuangTai.setState({ AI模型: 假默认组.id, AI思考强度: 'high' })

    await 发送聊天消息([{ role: 'user', content: '你好' }])

    const 调用参数 = 模拟请求.mock.calls.at(-1) as [string, RequestInit]
    const 主体 = JSON.parse((调用参数[1].body as string) ?? '{}')
    expect(主体.model).toBe(假默认组.id)
  })

  it('具体模型的思考档位与上下文标签按各自条目解析', () => {
    const 具体 = 解析模型(假具体模型.id)
    expect(具体.思考档位).toEqual(['low', 'high'])
    expect(具体.上下文标签).toBe('CTX 示例')
    expect(解析模型(假默认组.id).上下文标签).toBeUndefined()
  })
})
