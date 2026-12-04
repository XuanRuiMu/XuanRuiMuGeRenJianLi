import { ArrowUpRight } from 'lucide-react'
import { 个人信息 } from '../../数据/个人信息'
import { GTA6联机版网址, 恋爱吧网址, 本站网址 } from '../../数据/项目'
import { t, type 翻译键 } from '../../国际化/翻译'
import { 资源路径 } from '../../库/资源路径'
import { JiaSeLunBo } from './JiaSeLunBo'
import { JiShuZhan } from './JiShuZhan'
import { XiaZaiCaiDan } from './XiaZaiCaiDan'

interface 上线项目入口 {
  名称键: 翻译键
  描述键: 翻译键
  网址: string
}

const 上线项目表: 上线项目入口[] = [
  { 名称键: 'hero.liveResume', 描述键: 'hero.liveResumeDesc', 网址: 本站网址 },
  { 名称键: 'hero.liveLove', 描述键: 'hero.liveLoveDesc', 网址: 恋爱吧网址 },
  { 名称键: 'hero.liveGta6', 描述键: 'hero.liveGta6Desc', 网址: GTA6联机版网址 },
]

export function ShouPingBanKuai() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden px-4 sm:px-6 lg:px-8"
      aria-label={t('nav.hero')}
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col justify-center">
          <h1 className="mb-4">
            <img
              src={资源路径('/images/签字-alpha.webp')}
              alt={个人信息.name}
              className="h-40 w-auto object-contain drop-shadow-[0_2px_10px_rgba(60,30,15,0.35)] sm:h-48 lg:h-56 dark:invert dark:drop-shadow-none light:drop-shadow-none"
              data-testid="hero-signature"
            />
          </h1>
          <JiaSeLunBo />
          <div className="flex flex-wrap gap-3">
            <XiaZaiCaiDan />
          </div>
          <nav aria-label={t('hero.liveAria')} className="mt-7" data-testid="hero-live-projects">
            <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-text-secondary text-shadow-readable">
              {t('hero.liveTitle')}
            </p>
            <ul className="flex flex-wrap gap-2">
              {上线项目表.map((项目) => (
                <li key={项目.名称键} className="min-w-0">
                  <a
                    href={项目.网址}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 rounded-xl border border-border/70 bg-surface/60 px-3 py-2 no-underline backdrop-blur-sm transition-colors hover:border-primary/50 hover:bg-surface-elevated/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-medium text-text-primary">{t(项目.名称键)}</span>
                      <span className="truncate text-[11px] text-text-secondary">{t(项目.描述键)}</span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col justify-center">
          <JiShuZhan />
        </div>
      </div>
    </section>
  )
}
