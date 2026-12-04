import { useEffect, useRef, useState } from 'react'
import { 合并类名 } from '../../库/工具'
import { useJianShaoDongHua } from '../../钩子/useJianShaoDongHua'
import { t } from '../../国际化/翻译'
import { 职业方向, 岗位名表 } from '../../数据/职业方向'
import { 字符渐变色 } from './JiaSeJianBian'

interface 角色轮播属性 {
  角色表?: string[]
  打字速度?: number
  返回速度?: number
  返回延迟?: number
}

const 默认岗位名表 = 岗位名表()

export function JiaSeLunBo({
  角色表 = 默认岗位名表,

  打字速度 = 120,
  返回速度 = 80,
  返回延迟 = 3000,
}: 角色轮播属性) {
  const 减少动画 = useJianShaoDongHua()

  const 有岗位 = 角色表.length > 0
  const 岗位表 = 有岗位 ? 角色表 : [t(职业方向.directionKey)]

  const [typing, setTyping] = useState(() => ({
    词: 岗位表[0],
    文本: 减少动画 || !有岗位 ? 岗位表[0] : '',
  }))
  const roleRef = useRef(0)
  const charRef = useRef(0)
  const deletingRef = useRef(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (减少动画 || 角色表.length === 0) return
    let 已取消 = false

    const 帧步进 = () => {
      if (已取消) return
      const current = 角色表[roleRef.current]
      let 下一个文本: string
      if (!deletingRef.current) {
        charRef.current += 1
        下一个文本 = current.slice(0, charRef.current)
        if (charRef.current >= current.length) {
          deletingRef.current = true
          timerRef.current = window.setTimeout(帧步进, 返回延迟)
        } else {
          timerRef.current = window.setTimeout(帧步进, 打字速度)
        }
      } else {
        charRef.current -= 1
        下一个文本 = current.slice(0, charRef.current)
        if (charRef.current <= 0) {
          deletingRef.current = false
          roleRef.current = (roleRef.current + 1) % 角色表.length
          timerRef.current = window.setTimeout(帧步进, 打字速度)
        } else {
          timerRef.current = window.setTimeout(帧步进, 返回速度)
        }
      }
      setTyping({ 词: current, 文本: 下一个文本 })
    }

    timerRef.current = window.setTimeout(帧步进, 打字速度)
    return () => {
      已取消 = true
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [减少动画, 角色表, 打字速度, 返回速度, 返回延迟])

  const 字符单元表 = Array.from(typing.文本, (字符, 序号) => ({ 字符, 序号, 键: `${序号}-${字符}` }))

  return (
    <p
      className="mb-4 flex items-center gap-2 text-3xl font-medium text-shadow-readable sm:text-4xl"
      aria-label={`${t(职业方向.roleTickerAriaKey)}${岗位表.join('、')}`}
      data-testid="role-typewriter"
    >
      <span aria-hidden="true" className="font-mono text-primary">
        {'>'}
      </span>
      <span className="inline-flex items-end font-mono" role="status" aria-live="off">
        {}
        {字符单元表.map((单元) => (
          <span key={单元.键} className="whitespace-pre" style={{ color: 字符渐变色(单元.序号, typing.词.length) }}>
            {单元.字符}
          </span>
        ))}
        <span aria-hidden="true" className={合并类名('ml-0.5 text-[#f0abfc]', !减少动画 && 'caret-blink')}>
          {减少动画 ? '' : '|'}
        </span>
      </span>
    </p>
  )
}
