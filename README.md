# CazzTech Website (v2)

> 公司官网 — 双语 (中 / EN)、面向医疗机构与投资人 + 技术社区。

**在线地址:** [cazztech.vercel.app](https://cazztech.vercel.app)
**设计稿:** [design/2026-06-11-rebuild-design.md](design/2026-06-11-rebuild-design.md)

## 技术栈

- **框架:** Astro 5（静态生成 + Content Collections）
- **样式:** Tailwind CSS 4 + 自定义 design tokens
- **i18n:** `/cn/*` + `/en/*` 独立 URL 路由
- **测试:** Vitest（纯逻辑模块）
- **部署:** Vercel

## 信息架构

- `/cn/` 与 `/en/` 双语镜像
- **Solutions** — 临床场景视角（面向医院 / 投资人）
- **Products** — 项目视角（面向技术社区）
- About / Research / Contact

## 开发

```bash
npm install
npm run dev          # 开发服务器
npm run test         # 单元测试
npm run build        # 生产构建
npm run preview      # 预览构建
```

访问 `http://localhost:4321/components` 查看组件库预览（开发用）。

## 项目结构

```
src/
├── components/
│   ├── primitives/    Section, Container, Card, Badge, Button
│   ├── composites/    Stat, Timeline, CodeBlock, LangSwitcher, LinkArrow
│   ├── signature/     WireframeOrbit, StatusBar, SolutionTriad, Quote, GridBackground
│   ├── layout/        Nav, Footer
│   └── home/          Hero
├── content/
│   ├── products/{cn,en}/    6 个产品的中英文 Markdown
│   └── solutions/{cn,en}/   4 个临床场景的中英文 Markdown
├── i18n/              UI 字符串字典 + locale 工具
├── layouts/           BaseLayout
├── lib/               github / locale / solutions helpers
├── pages/
│   ├── index.astro    根重定向
│   ├── [locale]/      locale 子树
│   └── components.astro  组件预览（dev）
└── styles/            tokens + global + prose
```

## 添加新产品

1. 创建 `src/content/products/cn/<slug>.md` 与 `src/content/products/en/<slug>.md`
2. 填写 frontmatter（参考现有文件）：title / tagline / category / domain / status / github / techStack
3. 写正文 Markdown
4. 重启 dev server，产品自动出现在 `/products` 与首页

## 添加新场景（Solution）

1. 创建 `src/content/solutions/{cn,en}/<slug>.md`
2. 填写 frontmatter：title / tagline / audience / products / problem / metrics
3. 写正文 Markdown
4. 重启 dev server，场景自动出现

## 部署

推 master → Vercel 自动构建。
