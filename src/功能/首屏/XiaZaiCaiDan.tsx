import { useCallback, useEffect, useRef, useState } from 'react'
import { Archive, ChevronDown, Download } from 'lucide-react'
import { AnNiu } from '../../组件/基础组件/AnNiu'
import { t, type 翻译键 } from '../../国际化/翻译'
import { 下载简历 } from '../../库/简历'
import { 下载佐证材料包 } from '../../库/佐证材料包'

const 菜单项表 = [
  {
    id: 'resume',
    labelKey: 'hero.cta.downloadResume',
    icon: <Download size={18} aria-hidden="true" />,
    run: 下载简历,
  },
  {
    id: 'evidence',
    labelKey: 'hero.downloadMenu.evidence',
    icon: <Archive size={18} aria-hidden="true" />,
    run: 下载佐证材料包,
  },
] as const

export function XiaZaiCaiDan() {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuItemElementsRef = useRef<Array<HTMLButtonElement | null>>([])
  const pendingFocusRef = useRef(0)

  const 关闭 = useCallback((回到箭头: boolean) => {
    setOpen(false)
    if (回到箭头) triggerRef.current?.focus()
  }, [])

  const 聚焦项 = useCallback((索引: number) => {
    menuItemElementsRef.current[索引]?.focus()
  }, [])

  const 打开 = (索引: number) => {
    pendingFocusRef.current = 索引
    setActiveIndex(索引)
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const 索引 = pendingFocusRef.current
    pendingFocusRef.current = 0
    聚焦项(索引)
  }, [open, 聚焦项])

  useEffect(() => {
    if (!open) return
    const 指针按下 = (事件: PointerEvent) => {
      if (!containerRef.current?.contains(事件.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', 指针按下)
    return () => document.removeEventListener('pointerdown', 指针按下)
  }, [open])

  const 移动 = (索引: number) => {
    setActiveIndex(索引)
    聚焦项(索引)
  }

  const 菜单按键 = (事件: React.KeyboardEvent<HTMLDivElement>) => {
    const 项数 = 菜单项表.length
    if (!open) {
      if (事件.key === 'ArrowDown') {
        事件.preventDefault()
        打开(0)
      } else if (事件.key === 'ArrowUp') {
        事件.preventDefault()
        打开(项数 - 1)
      }
      return
    }
    if (事件.key === 'Escape') {
      事件.preventDefault()
      关闭(true)
    } else if (事件.key === 'ArrowDown') {
      事件.preventDefault()
      移动((activeIndex + 1) % 项数)
    } else if (事件.key === 'ArrowUp') {
      事件.preventDefault()
      移动((activeIndex - 1 + 项数) % 项数)
    } else if (事件.key === 'Home') {
      事件.preventDefault()
      移动(0)
    } else if (事件.key === 'End') {
      事件.preventDefault()
      移动(项数 - 1)
    } else if (事件.key === 'Enter' || 事件.key === ' ') {
      事件.preventDefault()
      执行(菜单项表[activeIndex])
    } else if (事件.key === 'Tab') {
      关闭(false)
    }
  }

  const 执行 = (项: (typeof 菜单项表)[number]) => {
    项.run()
    关闭(true)
  }

  return (
    <div ref={containerRef} className="relative inline-flex" onKeyDown={菜单按键}>
      <AnNiu
        变体="secondary"
        onClick={下载简历}
        图标={<Download size={32} />}
        className="h-16 rounded-r-none px-10 pr-8 text-lg"
      >
        {t('hero.cta.downloadResume')}
      </AnNiu>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="hero-download-menu"
        aria-label={t('hero.downloadMenu.trigger')}
        onClick={() => {
          if (open) 关闭(false)
          else 打开(0)
        }}
        className="inline-flex h-16 items-center justify-center rounded-full rounded-l-none bg-secondary py-0 pl-5 pr-6 text-white transition-all hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <ChevronDown
          size={22}
          aria-hidden="true"
          className={open ? 'rotate-180 transition-transform' : 'transition-transform'}
        />
      </button>

      {open && (
        <div
          id="hero-download-menu"
          role="menu"
          aria-label={t('hero.downloadMenu.label')}
          className="absolute left-0 top-[calc(100%+0.5rem)] z-30 w-64 overflow-hidden rounded-2xl border border-border/60 bg-surface/95 p-1 shadow-xl backdrop-blur"
        >
          {菜单项表.map((项, 索引) => (
            <button
              key={项.id}
              type="button"
              role="menuitem"
              ref={(节点) => {
                menuItemElementsRef.current[索引] = 节点
              }}
              tabIndex={索引 === activeIndex ? 0 : -1}
              data-active={索引 === activeIndex ? 'true' : undefined}
              onMouseEnter={() => setActiveIndex(索引)}
              onClick={() => 执行(项)}
              className={[
                'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors focus:outline-none',
                索引 === activeIndex
                  ? 'bg-primary/15 text-primary focus:bg-primary/15 focus:text-primary'
                  : 'text-text-primary hover:bg-white/10',
              ].join(' ')}
            >
              {项.icon}
              {t(项.labelKey as 翻译键)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
