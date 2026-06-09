# CazzTech Website

CazzTech 对外品牌官网，展示公司产品矩阵和技术实力。

**在线地址:** [cazztech.vercel.app](https://cazztech.vercel.app)

## 技术栈

- **框架:** [Astro 5](https://astro.build) — 静态生成，零 JS 首屏
- **样式:** [Tailwind CSS 4](https://tailwindcss.com) + 自定义 CazzTech 主题
- **内容:** Astro Content Collections + Markdown/MDX
- **部署:** [Vercel](https://vercel.com)

## 页面结构

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | Hero + 产品矩阵 + 技术栈 + CTA |
| 产品列表 | `/products` | 全部产品网格展示 |
| 产品详情 | `/products/[slug]` | 动态路由，Markdown 内容驱动 |
| 关于 | `/about` | 公司使命、创始人介绍、技术理念 |
| 联系 | `/contact` | 联系方式与合作咨询 |

## 产品内容

产品信息以 Markdown 文件存放在 `src/content/products/`，通过 Astro Content Collections 管理：

- **CazzSegmentator** — CT 医学影像分割
- **WiseSurgery** — 手术智能平台
- **CazzKB** — AI 知识库系统
- **CazzAi** — 多模态 AI 助手
- **CazzPatent** — 专利智能体
- **CazzAgent** — Agent 编排框架

## 目标受众

- 医院/医疗机构（手术 AI 产品）
- 投资人/合作伙伴（公司介绍）
- 技术社区（开源项目展示）
- 潜在人才（技术实力展示）

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/     # Astro 组件（Nav, Hero, Footer, ProductCard, TechBadge）
├── content/        # Content Collections（产品 Markdown）
├── layouts/        # 页面布局（BaseLayout）
├── pages/          # 路由页面
│   └── products/
│       ├── index.astro      # 产品列表
│       └── [slug].astro     # 产品详情（动态路由）
└── styles/         # 全局样式 + CazzTech 主题变量
```

## 部署

推送 `master` 分支后 Vercel 自动部署。配置文件：[vercel.json](vercel.json)
