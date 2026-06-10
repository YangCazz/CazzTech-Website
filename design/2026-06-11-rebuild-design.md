# CazzTech 官网重构设计 — v2

**日期**: 2026-06-11
**作者**: YangCazz + Claude (brainstorming session)
**状态**: 设计已确认,待实施
**取代**: [2026-06-09-website-design.md](2026-06-09-website-design.md)(v1,基础版)

---

## 0. 重构动机

v1 实现后页面"效果不够好"。核心问题:

| 问题 | 表现 |
|------|------|
| 视觉同质化 | 暗色 + 蓝紫渐变是当下所有 SaaS 默认审美,没有签名 |
| Hero 没有 wow | 一个标题 + 两个按钮,任何技术站都长这样 |
| 单一受众 | 6 个产品平铺,医院看不懂"CazzAgent" 是什么,投资人没看到团队 |
| 单语言 | 纯英文,国内医院/投资人体验差 |
| 维护成本隐患 | 内容硬编码在 .astro 文件、SVG 重复、无组件抽象 |

本次目标: **完全重构**,围绕 5 个决策展开。

---

## 1. 五个核心决策

| 维度 | 决定 | 理由 |
|------|------|------|
| 首要受众 | 医疗机构 + 投资人 | YangCazz 当前商业化阶段需要拿下医院合作和融资 |
| 语言 | 中英双语,独立 URL 路由 `/cn/*` + `/en/*` | 国内受众优先;SEO 双索引 |
| 视觉主基调 | 暗色实验室(B 方向) | 工程师审美 + 与 Anthropic / Linear 同谱系 |
| 视觉点缀 | 临床医学影像感(A 方向) | 在 Hero / Solutions / Products 节点撑住医疗专业感 |
| 信息架构 | Solutions(场景) + Products(技术) 拆分受众 | 同一份能力按受众视角呈现两次 |
| Hero 招牌 | ② 3D Wireframe + ③ Status Board 混合 | 双语言: wireframe 给医院,数据条给技术人才 |
| 可维护性核心 | 抽象组件库(15 个 primitives + 场景组件) | 后续加页面只需拼装 |

---

## 2. 信息架构

```
/                          → 检测 Accept-Language,301 → /cn/ 或 /en/
/cn/                       Home
/cn/solutions              Solutions 列表(临床场景视角)
/cn/solutions/[scene]      场景详情
/cn/products               Products 列表(项目视角)
/cn/products/[slug]        产品详情
/cn/research               Research(Meta-Loop / 知识网络 / 博客桥)
/cn/about                  About
/cn/contact                Contact
/en/* 完全镜像
```

### 2.1 Solutions vs Products 的拆分

**Solutions** — 解决方案,**面向医疗机构 / 投资人**,按临床场景叙事。文案语气: 落地、价值、对接。
**Products** — 产品,**面向技术社区 / 人才**,按项目仓库叙事。文案语气: 工程、技术栈、开源。

同一份 CazzSegmentator 在两个 namespace 下呈现完全不同:
- 在 `/cn/solutions/abdominal-ct-analysis` 下: "腹部 CT 多器官 AI 分析方案 — 解决放射科多模型部署难、显存占用大、流程不可控的问题"
- 在 `/cn/products/cazz-segmentator` 下: "Multi-model orchestration framework unifying nnUNet/MONAI/TotalSegmentator"

### 2.2 Solutions 初版 4 个场景

| 场景 | 涉及产品 | 目标客户 |
|------|----------|----------|
| 腹部 CT 多器官 AI 分析 | CazzSegmentator + CazzPhantom | 三甲医院放射科、医工合作团队 |
| 内窥镜手术实时识别 | CazzSurgery | 手术机器人厂商、外科科室 |
| 医院私域 AI 助手 | CazzKB + CazzAi | 医院信息科、临床 AI 实验室 |
| AI 专利与文档自动化 | CazzPatent | 科室/医工部门、技术转化办公室 |

每个场景 Markdown 模板:
```yaml
---
title: 腹部 CT 多器官 AI 分析
slug: abdominal-ct-analysis
audience: medical | tech
products: [cazz-segmentator, cazz-phantom]
problem: 放射科多模型部署难...
metrics:
  - { label: '分割 Dice', value: '99.2%' }
  - { label: '推理速度', value: '< 30s/case' }
hero_image: /scenes/abdominal-ct.svg
---
正文 markdown...
```

---

## 3. 视觉系统(Design Tokens)

### 3.1 色板

```css
/* === 中性 / 背景 === */
--bg-base:     #050810;
--bg-raised:   #0a0e17;   /* 卡片底色 */
--bg-elevate:  #111827;   /* 二级面板 */
--bg-glass:    rgba(15,23,42,0.6);  /* 配合 backdrop-blur-xl */

/* === 边框 === */
--border-subtle: rgba(255,255,255,0.06);
--border-strong: rgba(255,255,255,0.12);
--border-glow:   rgba(96,165,250,0.4);

/* === 文字 === */
--text-primary:   #f1f5f9;
--text-secondary: #94a3b8;
--text-tertiary:  #64748b;

/* === 品牌色 — 三色对应三个产品域 === */
--brand-medical:  #60a5fa;  /* medical 域,临床蓝 */
--brand-platform: #a78bfa;  /* platform 域,平台紫 */
--brand-tools:    #f472b6;  /* tools 域,工具粉 */
--brand-gradient: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%);

/* === 状态 === */
--status-live:    #22c55e;  /* 已上线 */
--status-dev:     #f59e0b;  /* 开发中 */
--status-planned: #64748b;  /* 规划中 */

/* === 阴影 === */
--shadow-glow-blue:   0 0 32px rgba(96,165,250,0.18);
--shadow-glow-purple: 0 0 32px rgba(167,139,250,0.18);
--shadow-card:        0 8px 24px rgba(0,0,0,0.4);

/* === 圆角 === */
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;
--radius-pill: 999px;

/* === 间距尺度 === */
--space-1: 4px;   --space-2: 8px;   --space-3: 12px;
--space-4: 16px;  --space-6: 24px;  --space-8: 32px;
--space-12: 48px; --space-16: 64px; --space-24: 96px;

/* === 动画 === */
--ease-out:   cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--duration-fast: 150ms;
--duration-base: 300ms;
--duration-slow: 600ms;
```

### 3.2 字体

```css
--font-sans-latin: 'Inter Variable', sans-serif;
--font-sans-cn:    'Noto Sans SC', sans-serif;
--font-sans:       var(--font-sans-cn), var(--font-sans-latin);
--font-mono:       'JetBrains Mono', monospace;

/* 尺度 */
--text-xs:   12px;   /* 数据点缀 */
--text-sm:   14px;   /* 次级文字 */
--text-base: 16px;   /* 正文 */
--text-lg:   18px;
--text-xl:   24px;
--text-2xl:  32px;
--text-3xl:  48px;   /* H2 */
--text-4xl:  64px;   /* H1 Hero 桌面 */
--text-5xl:  88px;   /* H1 Hero 大屏 */

/* 字重 — 仅 4 档 */
--font-normal: 400;
--font-medium: 500;
--font-bold:   700;
--font-extrabold: 800;
```

### 3.3 设计原则

1. **数据先行** — 任何有数字的场合都用 mono 字体(Dice 99.2%, 83 tests)给"工程师审美"
2. **光与玻璃** — 关键模块用 `backdrop-blur` 玻璃感 + 微弱 box-shadow glow,而非平面 flat
3. **三色锚定域** — medical 蓝 / platform 紫 / tools 粉,贯穿全站
4. **网格隐喻** — 全站背景隐约可见 40px 灰网格(`opacity: 0.04`),代表"基础设施"
5. **0 JS 优先** — 所有交互优先 CSS,无法实现的才用 Web Components

---

## 4. 组件库(15 个)

### Tier 1 — Primitives(必备 5)

| 组件 | 描述 |
|------|------|
| `Section` | 全宽 section 容器,接受 `tone="default \| muted \| accent"` |
| `Container` | 内容宽度 max-w-6xl 居中,padding 响应式 |
| `Card` | 暗色卡片,hover glow 边框,接受 `accent="medical \| platform \| tools"` |
| `Badge` | 圆角胶囊,接受 `status \| category \| tech`,自带颜色 |
| `Button` | `variant="primary \| secondary \| ghost"`,内置 `LinkArrow` |

### Tier 2 — Composites(增强 5)

| 组件 | 描述 |
|------|------|
| `Stat` | 数据块: label(uppercase mono) + 大数字(mono bold) + 趋势/单位 |
| `Timeline` | 垂直时间线,接受 entries 数组 |
| `CodeBlock` | 等宽代码,syntax-light highlight(Shiki),折叠/复制 |
| `LangSwitcher` | 中/EN 切换,自动保持当前路径下的同语言 URL |
| `LinkArrow` | "查看 →" 自带 hover 动画的箭头 |

### Tier 3 — Signature(签名 5)

| 组件 | 描述 |
|------|------|
| `WireframeOrbit` | Hero 3D 球体 wireframe + 旋转数据点(CSS 3D,0 JS) |
| `StatusBar` | 横向 4 块数据(projects/tests/models/uptime),数字 mono |
| `SolutionTriad` | 三栏: medical/platform/tools 各一张大卡 |
| `Quote` | 引用块,左边 4px 渐变竖线 |
| `GridBackground` | 全屏极淡网格背景,可放任意 section 底层 |

---

## 5. 页面布局

### 5.1 Home /cn/

```
┌────────────────────────────────────────────────┐
│ Nav (毛玻璃固顶)                                │
├────────────────────────────────────────────────┤
│                                                │
│  Hero                                          │
│  ┌────────────────┐  ┌──────────────────┐    │
│  │ 大标题左对齐    │  │                  │    │
│  │ "为手术机器人  │  │  WireframeOrbit  │    │
│  │  构建感知与决策"│  │  (旋转 3D 球)   │    │
│  │                │  │                  │    │
│  │ Subtitle       │  │  数据点光晕      │    │
│  │ [主CTA][次CTA] │  │                  │    │
│  └────────────────┘  └──────────────────┘    │
│                                                │
│  StatusBar  9 projects · 83 tests · 12 models  │
├────────────────────────────────────────────────┤
│ Section: "为谁服务"                             │
│ SolutionTriad: 医疗 / 平台 / 工具 三大卡        │
├────────────────────────────────────────────────┤
│ Section: "产品矩阵"                             │
│ ProductCard 网格 × 6                            │
├────────────────────────────────────────────────┤
│ Section: "技术哲学" → 链接 Research              │
├────────────────────────────────────────────────┤
│ Section: "合作" CTA                             │
├────────────────────────────────────────────────┤
│ Footer                                         │
└────────────────────────────────────────────────┘
```

### 5.2 Solutions /cn/solutions

- 顶部 Hero 横幅: "面向临床的 AI 解决方案"
- 4 个 Scene 大卡,每张 1280×400,左图右文,跳详情
- 底部 CTA: 联系合作

### 5.3 Solutions/[scene]

- Scene Hero band(标题 + 一句问题陈述 + 关键指标 Stat 横条)
- 痛点: 我们看到的问题
- 方案: 涉及哪些产品(链接 Product 详情) + 部署示意图
- 数据: 关键 metrics(精度、速度、显存等)
- CTA: 合作咨询 / 查看技术细节

### 5.4 Products /cn/products

- Hero: "9 个开源项目"
- 分类 Tab: All / Medical / Platform / Tools / Physical(可点切换,纯 CSS)
- ProductCard 网格,每张显示: 分类 / 状态 / 一句话 / 技术栈 / GitHub stars(构建时 fetch)

### 5.5 Products/[slug]

- TocSidebar 左侧固定目录(桌面);移动端折叠
- 顶部 ProductHero: logo + 标题 + tagline + 状态徽章 + GitHub 链接
- 技术栈 chip 行
- Markdown 正文(prose 样式升级)
- 底部 "Related Solutions"(反向链接到 solutions)

### 5.6 Research /cn/research

- 三个 Section: Meta-Loop 方法论 / Knowledge Map / 博客桥
- Knowledge Map 用 SVG 可视化技术雷达 + 内化状态
- 博客桥: 显示 yangcazz.github.io 最近 3-5 篇(RSS 构建时 fetch)

### 5.7 About /cn/about

- 创始人故事 long-form
- 公司哲学 5 条(Local-first / Modular / Open-source / 等)
- Timeline 关键节点
- Founder Card 升级版

### 5.8 Contact /cn/contact

- 多通道: Email / GitHub / WeChat QR / LinkedIn
- 简易合作意向表单(POST 到 Formspree 或 mailto),按受众分类: 医院/投资人/技术合作/招聘

---

## 6. 实施分阶段

| Phase | 工时 | 内容 | 验收 |
|------|------|------|------|
| **P0 基建** | 0.5d | 备份 src/ → 新建 tokens / i18n 配置 / 工具函数 / lint | `npm run dev` 启动空壳路由 |
| **P1 组件库** | 1.5d | Tier 1 (5) + Tier 2 (5) + Tier 3 (5) 共 15 个组件,`/components` 预览页 | 所有 15 个组件可独立预览 |
| **P2 Home + Solutions** | 1d | Home(拼装 Hero / StatusBar / SolutionTriad)+ Solutions list + 1 个 scene 详情 | 中文版 Home 可看 |
| **P3 其余页面** | 1d | Products + Research + About + Contact + 升级 6 个 product markdown | 中文版完整 |
| **P4 英文版** | 0.5d | 翻译 + 校对(中文先稳定) | 双语完整 |
| **P5 抛光** | 0.5d | Lighthouse 100 / SEO / OG image / 404 / analytics | 可发布 |

**总工时: 5d**(单人全职口径)

> **为什么 Tier 3 在 P1 一起做**: WireframeOrbit / StatusBar / SolutionTriad 是 Home 直接拼装的关键组件,与其在 P2 时混合"建组件 + 拼页面",不如在 P1 一次性把组件库做透,P2 起就是纯拼装。

### 6.1 WireframeOrbit 实施细节

不引入 Three.js。实现策略:

```
1. SVG 静态球体(经纬线 wireframe)— 12 条经线 + 8 条纬线
2. SVG 数据点 — 6 个圆点 absolute 定位在球面上
3. CSS transform: rotateY(360deg) 无限循环动画
4. 每个数据点单独 keyframe + 不同 delay 实现"周期闪烁"
5. 移动端禁用动画(prefers-reduced-motion)
```

**优势**: 0 JS, 0 bundle 增量, 加载即播放, 移动端流畅。
**Trade-off**: 不能真正 3D,只能模拟。未来升级 Three.js 时,WireframeOrbit 组件接口保持不变。

---

## 7. 文件结构

```
cazztech-website/
├── astro.config.mjs       (加 i18n 配置 + 站点元数据)
├── package.json
├── design/
│   ├── 2026-06-09-website-design.md   (历史,保留)
│   └── 2026-06-11-rebuild-design.md   (本文)
├── public/
│   ├── logo.svg
│   ├── favicon.ico
│   └── scenes/                        (Solutions 场景图)
├── src/
│   ├── components/
│   │   ├── primitives/                Tier 1
│   │   │   ├── Section.astro
│   │   │   ├── Container.astro
│   │   │   ├── Card.astro
│   │   │   ├── Badge.astro
│   │   │   └── Button.astro
│   │   ├── composites/                Tier 2
│   │   │   ├── Stat.astro
│   │   │   ├── Timeline.astro
│   │   │   ├── CodeBlock.astro
│   │   │   ├── LangSwitcher.astro
│   │   │   └── LinkArrow.astro
│   │   ├── signature/                 Tier 3
│   │   │   ├── WireframeOrbit.astro
│   │   │   ├── StatusBar.astro
│   │   │   ├── SolutionTriad.astro
│   │   │   ├── Quote.astro
│   │   │   └── GridBackground.astro
│   │   ├── layout/
│   │   │   ├── Nav.astro
│   │   │   ├── Footer.astro
│   │   │   └── MobileMenu.astro
│   │   ├── home/                      Home 专用 section
│   │   │   ├── Hero.astro
│   │   │   ├── SolutionsSection.astro
│   │   │   └── ProductsMatrix.astro
│   │   └── product/
│   │       ├── ProductCard.astro
│   │       ├── ProductHero.astro
│   │       ├── TocSidebar.astro
│   │       └── RelatedProducts.astro
│   ├── content/
│   │   ├── config.ts                  扩展 schema(加 i18n / scene 集合)
│   │   ├── products/
│   │   │   ├── en/                    现有 6 个 markdown,移到此处
│   │   │   └── cn/                    中文翻译,初版可由我生成草稿
│   │   └── solutions/
│   │       ├── en/                    4 个场景
│   │       └── cn/                    4 个场景
│   ├── i18n/
│   │   ├── ui.ts                      UI 字符串字典
│   │   ├── utils.ts                   getLocale / t() helper
│   │   └── locales.ts                 支持的 locales: ['cn', 'en']
│   ├── layouts/
│   │   └── BaseLayout.astro           接收 locale,渲染对应 Nav/Footer
│   ├── pages/
│   │   ├── index.astro                语言检测重定向
│   │   ├── [locale]/
│   │   │   ├── index.astro            Home
│   │   │   ├── solutions/
│   │   │   │   ├── index.astro
│   │   │   │   └── [slug].astro
│   │   │   ├── products/
│   │   │   │   ├── index.astro
│   │   │   │   └── [slug].astro
│   │   │   ├── research.astro
│   │   │   ├── about.astro
│   │   │   └── contact.astro
│   │   └── components.astro           组件预览页(dev only)
│   ├── styles/
│   │   ├── tokens.css                 所有 design tokens
│   │   ├── global.css                 reset + tokens import + 全局
│   │   └── prose.css                  Markdown 文章排版
│   └── lib/
│       ├── github.ts                  构建时 fetch stars/commits
│       ├── solutions.ts               场景与产品的映射 helper
│       └── locale.ts                  locale 检测、URL 构造
```

---

## 8. 内容迁移

### 8.1 现有产品 Markdown

6 个现有 `.md` 文件保持英文,移动到 `src/content/products/en/`。在 `cn/` 目录补对应中文版,由我生成首版,你后期修订。

### 8.2 Schema 升级

```ts
// src/content/config.ts
const products = defineCollection({
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['Medical AI', 'Platform', 'Tools', 'Physical']),
    domain: z.enum(['medical', 'platform', 'tools']),  // 决定 accent 颜色
    status: z.enum(['available', 'development', 'planned']),
    github: z.string().url(),
    order: z.number().default(10),
    techStack: z.array(z.string()).default([]),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).default([]),
    relatedSolutions: z.array(z.string()).default([]),
  }),
});

const solutions = defineCollection({
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    problem: z.string(),
    products: z.array(z.string()),  // 引用 product slugs
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
    audience: z.array(z.enum(['hospital', 'investor', 'partner', 'developer'])),
    heroImage: z.string().optional(),
    order: z.number().default(10),
  }),
});
```

---

## 9. 决策记录(ADR)

### ADR-1: 不引入 Three.js 做 Hero 3D

**Context**: Hero 招牌选 ② WireframeOrbit,自然反应是用 Three.js 做真 3D。
**Decision**: 用 CSS 3D + SVG 模拟,接口保持兼容。
**Consequence**: 加载 0 JS,但视觉是"伪 3D"。未来需要真 3D 时换实现,API 不变。

### ADR-2: i18n 用独立 URL 路由,不用 cookie/JS

**Context**: 双语方案 3 选 1。
**Decision**: `/cn/*` 和 `/en/*` 完全独立,SEO 双索引,Vercel 边缘节点缓存友好。
**Consequence**: 内容需双份,但通过 Content Collections + 命名约定降低成本。

### ADR-3: Solutions 与 Products 双视角

**Context**: 受众有医疗机构(场景思维)和技术社区(项目思维),拉扯严重。
**Decision**: 同一份能力按受众视角呈现两次,通过 schema 中 `relatedSolutions` / `products` 互链。
**Consequence**: 内容工作量增加 ~30%,但每个受众都有"自己的入口"。

### ADR-4: 组件分 Tier 1-3 而非 atomic/molecule

**Context**: 不引入 Atomic Design 全套约束。
**Decision**: 按使用频率和稳定性分 3 层,primitives(最稳)/ composites(组合)/ signature(独家)。
**Consequence**: 命名直观,后续替换 signature 不影响 primitives。

---

## 10. 验收清单

实施完成后应满足:

- [ ] 中英双语全站可访问,语言切换保持当前路径
- [ ] Lighthouse 性能 ≥ 95,可访问性 ≥ 95,SEO = 100
- [ ] 首屏(Hero + StatusBar)在 4G 网络下 ≤ 1.5s 渲染完
- [ ] 所有 Solutions 场景均链接到对应 Products,Products 反向链接到 Solutions
- [ ] 移动端 360px-768px 完整可用,Hero WireframeOrbit 自动简化或隐藏
- [ ] 新增一个产品仅需: 添加 markdown,无需改代码
- [ ] 新增一个 Solutions 场景仅需: 添加 markdown + 1 张图,无需改代码
- [ ] `/components` 预览页可一览所有组件(生产构建排除)
- [ ] CI 通过(后续): build 不报错、所有 i18n key 在双语下都存在

---

## 11. 后续(非本次范围)

- 真正的 Three.js 3D Hero 升级
- 博客整合(从 yangcazz.github.io RSS 拉文章列表)
- 联系表单后端(Formspree → 自建)
- Analytics(Plausible / Umami)
- Sitemap + robots.txt
- 暗/亮主题切换(当前只有暗)

---

**下一步**: 用 writing-plans skill 把本设计转成可执行的实施 plan,然后进入实施阶段。
