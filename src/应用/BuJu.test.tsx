import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { BuJu } from './BuJu'
import { t } from '../国际化/翻译'

vi.mock('../组件/主题切换/ZhuTiQieHuan', () => ({
  ZhuTiQieHuan: () => <button type="button" data-testid="theme-toggle" />,
}))

vi.mock('../组件/命令面板/MingLingMianBan', () => ({
  MingLingMianBan: () => <div data-testid="command-palette" />,
}))

vi.mock('../组件/AI聊天/AI聊天', () => ({
  AILiaoTian: () => <div data-testid="ai-chat" />,
}))

vi.mock('../组件/PWA状态指示器', () => ({
  PWAZhuangTaiZhiShiQi: () => <div data-testid="pwa-status" />,
}))

vi.mock('../组件/星空背景', () => ({
  XingKongXiXiBeiJing: ({ className, children }: { className?: string; children?: ReactNode }) => (
    <div data-testid="starry-background" className={className}>
      {children}
    </div>
  ),
  ShuiMoXianXianZheZhao: () => <div data-testid="ink-reveal-overlay" />,
}))

vi.mock('../库/分析接口', () => ({
  访问统计开关: false,
  useFangWenTongJi: () => ({ data: null, isLoading: false }),
  useShangBaoFangWen: () => ({ mutate: vi.fn() }),
}))

describe('Layout', () => {
  it('renders children and global starfield background', () => {
    render(
      <BuJu>
        <section data-testid="page-content">content</section>
      </BuJu>
    )

    expect(screen.getByTestId('page-content')).toBeInTheDocument()
    expect(screen.getByTestId('starry-background')).toBeInTheDocument()
    expect(screen.getByTestId('ink-reveal-overlay')).toBeInTheDocument()
  })

  it('renders navigation, theme toggle and overlays', () => {
    render(
      <BuJu>
        <div>page</div>
      </BuJu>
    )

    expect(document.getElementById('starry-gui-slot')).toBeInTheDocument()
    expect(screen.getByTestId('theme-toggle')).toBeInTheDocument()
    expect(screen.getByTestId('command-palette')).toBeInTheDocument()
    expect(screen.getByTestId('ai-chat')).toBeInTheDocument()
    expect(screen.getByTestId('pwa-status')).toBeInTheDocument()
  })

  it('星系参数面板触发器收进页脚彩蛋，且不再出现在首屏', () => {
    render(
      <BuJu>
        <div>page</div>
      </BuJu>
    )
    const 触发器 = document.getElementById('starry-gui-trigger')
    expect(触发器).not.toBeNull()
    expect(触发器?.closest('footer')).not.toBeNull()
    expect(触发器?.getAttribute('aria-haspopup')).toBe('dialog')
    expect(触发器?.getAttribute('aria-expanded')).toBe('false')
    expect(触发器).toHaveTextContent(t('footer.effectPanel'))
  })

  it('页脚始终挂载访客人数徽章', () => {
    render(
      <BuJu>
        <div>page</div>
      </BuJu>
    )
    expect(screen.getByTestId('visitor-counter-card')).toBeInTheDocument()
  })
})
