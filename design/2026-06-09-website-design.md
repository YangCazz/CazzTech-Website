# CazzTech 官网设计

**日期**: 2026-06-09
**状态**: 设计中

---

## 1. 技术决策

| 维度 | 选择 | 原因 |
|------|------|------|
| 框架 | Astro 5.x | 组件化 + Markdown 内容驱动 + 零 JS 默认输出 |
| 样式 | Tailwind CSS 4 | 快速原型，暗色主题易维护 |
| 部署 | Vercel（免费） | 自动构建，支持自定义域名，性能好 |
| 域名 | 先 GitHub Pages / Vercel 域名，后期注册 cazz.tech | 分阶段 |
| 字体 | Inter（正文）+ JetBrains Mono（代码/技术名） | 现代科技感 |
| 图标 | Lucide Icons（轻量 SVG） | 开源免费 |

## 2. 信息架构

```
首页 /                    Hero + 产品矩阵 + 技术实力 + CTA
├── 产品 /products        各产品详情页
│   ├── /products/cazz-segmentator
│   ├── /products/cazz-surgery
│   ├── /products/cazz-kb
│   ├── /products/cazz-ai
│   ├── /products/cazz-agent
│   └── /products/cazz-patent
├── 关于 /about           公司愿景、创始人、技术哲学
├── 博客 /blog            链接到 yangcazz.github.io
└── 联系 /contact         邮件、GitHub、社交媒体入口
```

### 各页面内容

**首页**:
- Hero: 一句话价值主张（"AI for Surgical Robotics"）
- 产品矩阵：6 个产品卡片，按医疗/平台/工具三栏布局
- 技术栈条：展示核心技术关键词（PyTorch, MONAI, LangGraph, FastAPI...）
- CTA: 联系合作 / GitHub 入口

**产品页**:
- 每个产品一个页面，内容：功能简介、技术架构图、GitHub 链接、状态标签
- 共 6 个产品页，模板统一，内容独立

**关于**:
- 公司愿景（2-3 段）
- 创始人简介（YangCazz）
- 链接到博客和 GitHub

**联系**:
- 邮箱、GitHub、LinkedIn
- 暂不需要表单（等公司正式运营后加）

## 3. 视觉设计

### 配色

| 用途 | 颜色 | Hex |
|------|------|-----|
| 主背景 | 深蓝黑 | #0a0e17 |
| 卡片/面板 | 深蓝灰 | #111827 |
| 边框 | 灰蓝 | #1e293b |
| 主强调色 | 科技蓝 | #3b82f6 |
| 次强调色 | 紫色（医疗AI） | #8b5cf6 |
| 正文 | 浅灰白 | #e2e8f0 |
| 次级文本 | 灰色 | #94a3b8 |
| 成功/可用 | 绿色 | #22c55e |
| 警告/开发中 | 琥珀色 | #f59e0b |

### 排版

- 标题：Inter Bold，1.5-2em
- 正文：Inter Regular，1rem
- 技术名/代码：JetBrains Mono，0.875rem
- 响应式：桌面优先，移动断点 768px

### 背景

- 首页 Hero：暗色渐变 + 网格线 + 微弱的点阵图案
- 内页：纯暗色背景，微妙渐变

## 4. 组件设计

### 导航栏（全局）
- 固定顶部，毛玻璃效果（backdrop-blur）
- Logo（文字标 "CazzTech"）+ 链接（产品/关于/博客/联系）
- 移动端：汉堡菜单

### 产品卡片
- 图标 + 名称 + 一句话描述 + 状态标签 + GitHub ⭐ 数
- Hover 时边框发光

### Hero Section
- 大字标题："Building the Future of Surgical Intelligence"
- 副标题："从医学影像到手术机器人——全栈 AI 能力"
- 两个 CTA 按钮："View Products" / "GitHub"

### Footer
- 链接：GitHub / Blog / Email
- Copyright

## 5. 项目结构

```
cazztech-website/
├── astro.config.mjs
├── package.json
├── tailwind.config.mjs
├── src/
│   ├── pages/
│   │   ├── index.astro          # 首页
│   │   ├── products/
│   │   │   ├── index.astro      # 产品总览
│   │   │   └── [slug].astro     # 单个产品页
│   │   ├── about.astro          # 关于
│   │   └── contact.astro        # 联系
│   ├── layouts/
│   │   └── BaseLayout.astro     # 全局布局
│   ├── components/
│   │   ├── Nav.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── ProductCard.astro
│   │   └── TechBadge.astro
│   ├── content/
│   │   └── products/            # 产品 Markdown
│   │       ├── cazz-segmentator.md
│   │       ├── cazz-surgery.md
│   │       ├── cazz-kb.md
│   │       ├── cazz-ai.md
│   │       ├── cazz-agent.md
│   │       └── cazz-patent.md
│   └── styles/
│       └── global.css
└── public/
    └── logo.svg
```

## 6. 与博客的协同

- 官网导航栏有 "Blog →" 链接到 yangcazz.github.io
- 博客侧边栏或 about 页有 "CazzTech →" 链接回官网
- 两个站点共享视觉 DNA（暗色 + 蓝紫 accent），但官网更克制
