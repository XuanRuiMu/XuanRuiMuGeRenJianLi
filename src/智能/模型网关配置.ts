export const 网关模型ID = 'group/magpie-2'

export const 网关最大令牌 = 8192

export const 网关检索条数 = 8

function 读取浮点环境变量(原始值: string | undefined, 默认值: number): number {
  if (原始值 === undefined || 原始值 === '') return 默认值
  const 解析值 = Number(原始值)
  if (!Number.isFinite(解析值) || 解析值 < 0) return 默认值
  return 解析值
}

export const RAG检索最低分 = 读取浮点环境变量(import.meta.env.VITE_RAG_MIN_SCORE, 0.3)

export const 网关端点 = '/api/ai/deepseek'
