import { type ReactNode } from 'react'
import { KeDiaoDaoHang } from '../组件/可调导航/KeDiaoDaoHang'
import { MingLingMianBan } from '../组件/命令面板/MingLingMianBan'
import { AILiaoTian } from '../组件/AI聊天/AI聊天'
import { PWAZhuangTaiZhiShiQi } from '../组件/PWA状态指示器'
import { XingKongXiXiBeiJing, ShuiMoXianXianZheZhao } from '../组件/星空背景'
import { FangKeJiShu } from '../组件/访客计数/FangKeJiShu'
import { useJingMoZhanShiTu } from '../钩子/useJingMoZhanShiTu'
import { SlidersHorizontal } from 'lucide-react'
import { t } from '../国际化/翻译'

interface 布局属性 {
  children: ReactNode
}

export function BuJu({ children }: 布局属性) {
  useJingMoZhanShiTu()
  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-text-primary">
      <XingKongXiXiBeiJing className="z-0" />
      <ShuiMoXianXianZheZhao />
      <div className="relative z-10 flex min-h-screen flex-col">
        <PWAZhuangTaiZhiShiQi />
        <KeDiaoDaoHang />

        <main className="relative z-10 flex-1 pt-16">{children}</main>

        <footer className="border-t border-border px-4 py-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted text-shadow-readable sm:flex-row sm:items-center">
            <span>{t('footer.copyright')}</span>
            <div id="starry-gui-root" className="flex items-center">
              <button
                id="starry-gui-trigger"
                type="button"
                aria-haspopup="dialog"
                aria-expanded="false"
                aria-label={t('footer.effectPanel')}
                title={t('footer.effectPanel')}
                data-testid="effects-panel-trigger"
                className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-2.5 py-1 text-[11px] transition-colors hover:border-primary/40 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <SlidersHorizontal size={12} aria-hidden="true" />
                {t('footer.effectPanel')}
              </button>
            </div>
            <FangKeJiShu />
            <span>{t('footer.status')}</span>
          </div>
        </footer>

        <MingLingMianBan />
        <AILiaoTian />
        <div
          id="starry-gui-slot"
          className="fixed z-[1000] hidden w-[300px] overflow-hidden rounded-lg border border-border bg-surface shadow-xl"
        />
      </div>
    </div>
  )
}
