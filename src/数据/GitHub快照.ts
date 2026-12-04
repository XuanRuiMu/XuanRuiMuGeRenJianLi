/**
 * GitHub 公开仓库快照 · 由 scripts/同步GitHub快照.js 自动生成，请勿手改。
 * 生成时间：2026-12-04T07:50:22.248Z
 * 数据来源：GitHub REST API（仓库列表 + 语言分布 + README）
 */
export interface GitHub快照元信息类型 {
  账号: string
  公开仓库总数: number
  纳入仓库数: number
  生成时间: string
}

export interface GitHub仓库快照条目 {
  全名: string
  名称: string
  简介: string
  主语言: string
  语言分布: Array<{ 语言: string; 字节: number }>
  星标数: number
  分叉数: number
  默认分支: string
  最近推送时间: string
  开源许可证: string
  主题: string[]
  地址: string
  README摘录: string
}

export const GitHub快照元信息: GitHub快照元信息类型 = {
  账号: 'XuanRuiMu',
  公开仓库总数: 7,
  纳入仓库数: 5,
  生成时间: '2026-12-04T07:50:22.248Z',
}

export const GitHub快照生成时间 = '2026-12-04T07:50:22.248Z'

export const GitHub仓库快照: GitHub仓库快照条目[] = [
  {
    全名: 'XuanRuiMu/HeWoLianAiBa',
    名称: 'HeWoLianAiBa',
    简介: '全栈AI恋爱模拟游戏：和一个有记忆、有性格、会成长的角色恋爱。实时聊天、好感度系统、AI军师支招、3D角色、语音通话。Vue3+Express5+PostgreSQL+Redis+Socket.IO。',
    主语言: 'TypeScript',
    语言分布: [
      {
        语言: 'TypeScript',
        字节: 5512544,
      },
      {
        语言: 'C',
        字节: 2067392,
      },
      {
        语言: 'Vue',
        字节: 1344728,
      },
      {
        语言: 'HTML',
        字节: 1165075,
      },
      {
        语言: 'JavaScript',
        字节: 406550,
      },
    ],
    星标数: 1,
    分叉数: 0,
    默认分支: 'main',
    最近推送时间: '2026-12-04T07:47:17Z',
    开源许可证: 'MIT',
    主题: ['ai', 'chatbot', 'dating-sim', 'express', 'postgresql', 'redis', 'socket-io', 'typescript', 'vue3'],
    地址: 'https://github.com/XuanRuiMu/HeWoLianAiBa',
    README摘录:
      '和我恋爱吧 · HeWoLianAiBa全栈AI恋爱模拟游戏 —— 和一个有记忆、有性格、会成长的角色恋爱。实时聊天、好感度系统、AI军师支招、3D角色互动、语音通话，全栈TypeScript构建。 🌐 简体中文 ｜ English这是什么？ 和我恋爱吧 是一款跑在浏览器里的AI恋爱模拟游戏： 与一个 有长期记忆、有角色性格、会随好感度变化 的AI角色恋爱； 实时聊天 （Socket.IO），随时秒回； 聊得越好 好感度 越高，角色对你的态度与剧情随之改变； 可以把你AI角色的烦恼抛给AI军师 ，让它给你支招； 支持3D角色形象 与 语音 互动、 语音/视频通话 、 截图留念 、 挑战/战绩 玩法； 附带 专属管理后台 （',
  },
  {
    全名: 'XuanRuiMu/GTA6-XuanRuiMu',
    名称: 'GTA6-XuanRuiMu',
    简介: 'GTA6风格开放世界（纽约底图+罪恶都市玩法）',
    主语言: 'JavaScript',
    语言分布: [
      {
        语言: 'JavaScript',
        字节: 4634026,
      },
      {
        语言: 'TypeScript',
        字节: 3289288,
      },
      {
        语言: 'CSS',
        字节: 199308,
      },
      {
        语言: 'HTML',
        字节: 114655,
      },
      {
        语言: 'Python',
        字节: 18897,
      },
    ],
    星标数: 0,
    分叉数: 0,
    默认分支: 'main',
    最近推送时间: '2026-12-04T07:42:31Z',
    开源许可证: '',
    主题: [],
    地址: 'https://github.com/XuanRuiMu/GTA6-XuanRuiMu',
    README摘录: '',
  },
  {
    全名: 'XuanRuiMu/XuanRuiMuGeRenJianLi',
    名称: 'XuanRuiMuGeRenJianLi',
    简介: 'AI-Native开发者的3D星际档案馆在线简历：Three.js沉浸式3D场景+Cmd+K命令面板+AI问答+技能雷达图+PWA。React19+Vite8+Tailwind4。',
    主语言: 'TypeScript',
    语言分布: [
      {
        语言: 'TypeScript',
        字节: 1174564,
      },
      {
        语言: 'JavaScript',
        字节: 66356,
      },
      {
        语言: 'CSS',
        字节: 51315,
      },
      {
        语言: 'Python',
        字节: 26396,
      },
      {
        语言: 'HTML',
        字节: 6901,
      },
    ],
    星标数: 1,
    分叉数: 0,
    默认分支: 'main',
    最近推送时间: '2026-12-04T07:42:22Z',
    开源许可证: 'MIT',
    主题: ['ai', 'cv', 'portfolio', 'pwa', 'r3f', 'react', 'resume', 'tailwindcss', 'threejs', 'vite'],
    地址: 'https://github.com/XuanRuiMu/XuanRuiMuGeRenJianLi',
    README摘录:
      '玄锐暮个人简历 · XuanRuiMuGeRenJianLi AI Native开发者的3D星际档案馆在线简历 —— 沉浸式3D场景+Cmd+K命令面板+AI问答+技能雷达图+PWA安装，把「简历」做成一款浏览体验。 🌐 简体中文 ｜ English（英文版仅项目说明文档，站内界面为单语中文） 在线预览 🚀 玄锐暮的3D简历档案馆 → https://github.com/XuanRuiMu/XuanRuiMuGeRenJianLi这是什么？ 一个 内容优先、技术炫技 的在线个人简历网站，把求职简历做成了「可浏览的沉浸式作品」： 🪐 3D星际档案馆界面 ：Three.js打造的沉浸3D场景，作品如展品般陈列； ⌘ Cmd+K命令面板 ：像IDE一样，按Cmd+K快速跳转任意板块； 🤖 AI问答 ：直接向「简历」提问，AI结合站内内容回答； 📡 技能雷达图 ：自研SVG可视化展示技能熟练度分布； 🌐 单语中文 ：界面文案统一简体中文（ src/国际化/zh CN.json单一语言包）； 📱 PWA离线 ：可安装到桌面/手机，离线可看； ♿ 无障碍友好 ：字体排版测试、可访问性优化。 板块一览 板块 内容 👋 关于我（About） 个人介绍与价值观 🛠️ 技能（Skills） 技能雷达图/技术栈矩阵 🎨 作品集（Showcase） 学历、课程、设计、媒体、项目作品陈列 📂 项目（Projects） 开源项目：循环工程/和我恋爱吧/',
  },
  {
    全名: 'XuanRuiMu/loop-engineering',
    名称: 'loop-engineering',
    简介: '让普通AI大模型用「更多token+更长时间+强制验证」换世界级产出：Orchestrator编排+Headless子代理+熔断+三轴审查+元循环自改进的元技能包，9个技能开箱即用。',
    主语言: '',
    语言分布: [],
    星标数: 1,
    分叉数: 0,
    默认分支: 'main',
    最近推送时间: '2026-11-30T08:09:58Z',
    开源许可证: 'MIT',
    主题: [
      'agent-skills',
      'ai-agent',
      'automation',
      'autonomous-agent',
      'claude-code',
      'code-review',
      'cursor',
      'llm',
      'meta-skill',
      'orchestrator',
      'prompt-engineering',
      'self-improving',
      'tdd',
      'trae',
      'workbuddy',
    ],
    地址: 'https://github.com/XuanRuiMu/loop-engineering',
    README摘录:
      '循环工程skill面向中大型编程任务的技能集：1个流程编排器+8个专项技能。每个技能以SKILL.md为入口，可直接复制到宿主技能目录使用。 技能 技能 定位 循环工程 流程编排器：目标定义、功能点拆分、状态外置、子代理派发、三道三轴门、质量门 代码需求实现器 单功能点需求执行引擎：需求澄清、垂直切片TDD、极限测试、三轴审查Bug修复 单个或同类bug：根因深挖、同类问题一并处理、回归测试、预防分析 软件测试 测试编写与覆盖审计：6个基础维度、垂直切片TDD、测试缺口分析 三轴审查G1问题、G2计划、G3代码三阶段的Standards/Spec/BlindSpot独立审查 方案审查 实施前对抗审查：快速模式、深度四角色、追问模式 生成PRD对话上下文转PRD，并拆分为垂直切片Issue纾困复盘 卡顿时的现状梳理、假设验证与方向判断 会话交接 把上下文压缩成交接文档，供下一个代理继续 使用方式 把skills/<技能名 整个目录复制到宿主的技能目录。技能之间通过名称互相调用，建议整组安装。 许可MIT，见LICENSE。',
  },
  {
    全名: 'XuanRuiMu/XRMChaJian',
    名称: 'XRMChaJian',
    简介: '暮澜纪元Minecraft MMORPG服务端插件集：技能/属性/天赋/任务/乐器/驭空术/组队，领域驱动设计，配套登录服插件与共享基础设施模块。Java 25+Gradle+Guice+MySQL。',
    主语言: 'Java',
    语言分布: [
      {
        语言: 'Java',
        字节: 4082354,
      },
      {
        语言: 'Python',
        字节: 60129,
      },
    ],
    星标数: 0,
    分叉数: 0,
    默认分支: 'main',
    最近推送时间: '2026-10-15T02:40:39Z',
    开源许可证: 'MIT',
    主题: [],
    地址: 'https://github.com/XuanRuiMu/XRMChaJian',
    README摘录:
      'XRMChaJian · 玄锐暮插件 暮澜纪元Minecraft MMORPG服务端插件集 —— 技能/属性/天赋/任务/乐器/驭空术/组队，领域驱动设计的完整MMO玩法引擎；配套登录服插件与共享基础设施模块，全模块高度可测试。 🌐 简体中文 ｜ English这是什么？ XRMChaJian（玄锐暮插件） 是国产MMORPG服务器「 暮澜纪元 」的整套插件代码库。它不是一个 小玩具插件 ，而是一套 领域驱动设计 的MMO玩法引擎： 核心设计理念： 领域层不依赖Bukkit API ，全部业务以纯Java领域模型+服务接口表达，基础设施层再通过Guice装配并适配到Minecraft——这让整个引擎可以被 单元测试直接测试 ，而不是只能 上线试错 。 XRM —— 核心玩法引擎 领域模型（ 领域层/ ） 子域 内容 ⚔️ 战斗 伤害管线（多阶段处理器）、伤害上下文、战斗状态、角色类型 🎯 技能 技能定义/上下文、参数注册表/读取器、按键绑定、施法类型 ✨ 效果 效果定义/实例/处理器（可叠加、可调度） 📊 属性 属性注册表、修饰器、派生属性计算、快照 🌟 天赋 天赋图/节点/选择/类型（树状成长体系） 📜 任务 任务定义/分类/目标/进度/奖励 🎵 乐器 完整音乐系统：音高方块映射、滑音/颤音、弯音调制、和弦预设、力度档、延音、量化、钢琴卷帘编辑器、MIDI/NBS导入导出 🦅 驭空术 飞行状态/配置（坐骑式飞行玩法） 👥 组队 队伍/组队操作结果 👤 玩家 玩家会话/快照/位置 💧 资源 资源类型/定义（血量、法力等派生资源） 业务与表现层 业务层 ：技能注册/释放/冷却、效果调度/注册、天赋管理、属性计算、组队、乐器、任务管理、目标选择、伤害计算、吸血、仇恨、驭空术、资源变更、公共冷却显示……接口+实现分离，方便替换； 表现层 ：命令处理器（技能/属性/天赋/任务/组队/乐器/驭空术/生命条缩放/战斗日志/总菜单/管理）、事件监听器（技能按键、装备切换、移动打断、效果生命周期、反伤、岩浆免疫、末影人/猪灵/蜘蛛控制等）、计分板、BossBar； 基础设施层 ：内存实现（测试友好）、YAML配置/翻译加载、Bukkit适配、数据库连接池（HikariCP+MySQL）、MIDI/NBS/mod输入通道、NoteBlockAPI适配、资源包管理器。 XRMdenglu —— 登录服插件 登录服独立成插件，负责玩家进场到进游戏前的全部环节： 🎭 职业选择GUI ：职业（角色类型/世界维度）选择界面，含职业描述颜色规则',
  },
]
