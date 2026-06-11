# CazzTech Website v2 Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Greenfield rewrite of `cazztech-website` from current 5-page English-only site to a bilingual (`/cn/` + `/en/`) dual-audience (Solutions vs Products) site with 15-component library and CSS-3D Hero WireframeOrbit.

**Architecture:** Astro 5 static site with content collections, i18n via independent URL routing, design-token-driven Tailwind 4 theme, 0-JS visual signature components (CSS 3D + animations), Vitest for pure-logic unit tests, manual visual verification via `/components` preview page.

**Tech Stack:**
- Framework: Astro 5.x (`@astrojs/mdx`)
- Styling: Tailwind CSS 4 (token-driven via `@theme`)
- Content: Astro Content Collections + zod schemas
- Tests: Vitest for `lib/` and `i18n/utils`
- Build: Vercel, `npm run build`
- Spec source: [2026-06-11-rebuild-design.md](2026-06-11-rebuild-design.md)

---

## Phase 0 — Infrastructure (target 0.5 day)

### Task 0.1: Snapshot v1 and wipe src/

**Files:**
- Tag: `v1-snapshot` on current commit
- Delete: `src/` (replaced in subsequent tasks)
- Keep: `public/`, `astro.config.mjs`, `package.json`, `design/`

- [ ] **Step 1: Verify clean working tree**

```bash
cd brand/cazztech-website
git status
```
Expected: working tree clean (apart from `.superpowers/` which is gitignored).

- [ ] **Step 2: Tag current state**

```bash
git tag -a v1-snapshot -m "Snapshot before v2 rebuild"
git tag -l
```
Expected: `v1-snapshot` listed.

- [ ] **Step 3: Wipe src/**

```bash
rm -rf src
mkdir src
```

- [ ] **Step 4: Commit the wipe**

```bash
git add -A
git commit -m "chore: wipe src/ for v2 rebuild (snapshot at v1-snapshot tag)"
```

---

### Task 0.2: Install dev dependencies (Vitest + Sharp)

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install Vitest, sharp (for OG image), and astro-icon**

```bash
npm install -D vitest @vitest/ui happy-dom
npm install sharp astro-icon
```

- [ ] **Step 2: Add scripts to package.json**

Edit `package.json` to add under `scripts`:
```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- [ ] **Step 3: Create vitest.config.ts**

Create `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.ts'],
    globals: true,
  },
});
```

- [ ] **Step 4: Verify**

```bash
npx vitest --version
npm run test
```
Expected: vitest reports "No test files found" (no tests yet) and exits 0.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts
git commit -m "chore: add vitest + sharp + astro-icon"
```

---

### Task 0.3: Create design tokens

**Files:**
- Create: `src/styles/tokens.css`

- [ ] **Step 1: Write tokens.css**

Create `src/styles/tokens.css`:
```css
/* CazzTech Design Tokens — v2 */
:root {
  /* === Backgrounds === */
  --bg-base:     #050810;
  --bg-raised:   #0a0e17;
  --bg-elevate:  #111827;
  --bg-glass:    rgba(15, 23, 42, 0.6);

  /* === Borders === */
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-strong: rgba(255, 255, 255, 0.12);
  --border-glow:   rgba(96, 165, 250, 0.4);

  /* === Text === */
  --text-primary:   #f1f5f9;
  --text-secondary: #94a3b8;
  --text-tertiary:  #64748b;

  /* === Brand (3 domains) === */
  --brand-medical:  #60a5fa;
  --brand-platform: #a78bfa;
  --brand-tools:    #f472b6;
  --brand-gradient: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%);

  /* === Status === */
  --status-live:    #22c55e;
  --status-dev:     #f59e0b;
  --status-planned: #64748b;

  /* === Shadows === */
  --shadow-glow-blue:   0 0 32px rgba(96, 165, 250, 0.18);
  --shadow-glow-purple: 0 0 32px rgba(167, 139, 250, 0.18);
  --shadow-card:        0 8px 24px rgba(0, 0, 0, 0.4);

  /* === Radius === */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-pill: 999px;

  /* === Spacing === */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  /* === Animation === */
  --ease-out:     cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out:  cubic-bezier(0.65, 0, 0.35, 1);
  --duration-fast: 150ms;
  --duration-base: 300ms;
  --duration-slow: 600ms;

  /* === Typography === */
  --font-sans-latin: 'Inter Variable', 'Inter', system-ui, sans-serif;
  --font-sans-cn:    'Noto Sans SC', sans-serif;
  --font-sans:       var(--font-sans-cn), var(--font-sans-latin);
  --font-mono:       'JetBrains Mono', ui-monospace, monospace;

  --text-xs:    12px;
  --text-sm:    14px;
  --text-base:  16px;
  --text-lg:    18px;
  --text-xl:    24px;
  --text-2xl:   32px;
  --text-3xl:   48px;
  --text-4xl:   64px;
  --text-5xl:   88px;

  --font-normal:    400;
  --font-medium:    500;
  --font-bold:      700;
  --font-extrabold: 800;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/tokens.css
git commit -m "feat(styles): add design tokens (v2)"
```

---

### Task 0.4: Create global.css with Tailwind 4 theme bridge

**Files:**
- Create: `src/styles/global.css`

- [ ] **Step 1: Write global.css**

Create `src/styles/global.css`:
```css
@import "tailwindcss";
@import "./tokens.css";
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&family=Noto+Sans+SC:wght@400;500;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

@theme {
  --color-bg-base:     #050810;
  --color-bg-raised:   #0a0e17;
  --color-bg-elevate:  #111827;
  --color-border-subtle: rgba(255, 255, 255, 0.06);
  --color-border-strong: rgba(255, 255, 255, 0.12);
  --color-text-primary:   #f1f5f9;
  --color-text-secondary: #94a3b8;
  --color-text-tertiary:  #64748b;
  --color-brand-medical:  #60a5fa;
  --color-brand-platform: #a78bfa;
  --color-brand-tools:    #f472b6;
  --color-status-live:    #22c55e;
  --color-status-dev:     #f59e0b;
  --color-status-planned: #64748b;
  --font-sans: 'Noto Sans SC', 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}

html {
  background-color: var(--bg-base);
  color: var(--text-primary);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

body {
  min-height: 100vh;
}

::selection {
  background-color: rgba(96, 165, 250, 0.3);
  color: var(--text-primary);
}

/* Subtle background grid (signature visual) */
.bg-grid {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/global.css
git commit -m "feat(styles): add global.css with Tailwind 4 theme bridge"
```

---

### Task 0.5: Configure Astro i18n routing

**Files:**
- Modify: `astro.config.mjs`

- [ ] **Step 1: Update astro.config.mjs**

Overwrite `astro.config.mjs`:
```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://cazztech.vercel.app',
  i18n: {
    defaultLocale: 'cn',
    locales: ['cn', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
    fallback: { en: 'cn' },
  },
  integrations: [mdx(), icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

- [ ] **Step 2: Verify build still parses config**

```bash
npx astro check 2>&1 | head -20
```
Expected: no syntax errors (may report missing pages — fine, addressed later).

- [ ] **Step 3: Commit**

```bash
git add astro.config.mjs
git commit -m "feat(config): enable Astro i18n with /cn + /en routing"
```

---

### Task 0.6: Create i18n locales + utils

**Files:**
- Create: `src/i18n/locales.ts`
- Create: `src/i18n/utils.ts`
- Create: `src/i18n/utils.test.ts`

- [ ] **Step 1: Write locales.ts**

Create `src/i18n/locales.ts`:
```ts
export const LOCALES = ['cn', 'en'] as const;
export type Locale = typeof LOCALES[number];
export const DEFAULT_LOCALE: Locale = 'cn';

export const LOCALE_LABELS: Record<Locale, string> = {
  cn: '中文',
  en: 'English',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
```

- [ ] **Step 2: Write utils.test.ts (FAILING)**

Create `src/i18n/utils.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { getLocaleFromUrl, switchLocaleUrl, localizedPath } from './utils';

describe('getLocaleFromUrl', () => {
  it('extracts cn from /cn/anything', () => {
    expect(getLocaleFromUrl(new URL('https://x.com/cn/products'))).toBe('cn');
  });
  it('extracts en from /en/anything', () => {
    expect(getLocaleFromUrl(new URL('https://x.com/en/about'))).toBe('en');
  });
  it('returns default cn when no locale prefix', () => {
    expect(getLocaleFromUrl(new URL('https://x.com/anything'))).toBe('cn');
  });
});

describe('switchLocaleUrl', () => {
  it('switches /cn/products to /en/products', () => {
    expect(switchLocaleUrl('/cn/products', 'en')).toBe('/en/products');
  });
  it('switches /en/about to /cn/about', () => {
    expect(switchLocaleUrl('/en/about', 'cn')).toBe('/cn/about');
  });
  it('handles nested paths', () => {
    expect(switchLocaleUrl('/cn/products/cazz-segmentator', 'en')).toBe('/en/products/cazz-segmentator');
  });
  it('handles trailing slash', () => {
    expect(switchLocaleUrl('/cn/', 'en')).toBe('/en/');
  });
});

describe('localizedPath', () => {
  it('prefixes relative path with locale', () => {
    expect(localizedPath('cn', '/about')).toBe('/cn/about');
  });
  it('handles root path', () => {
    expect(localizedPath('en', '/')).toBe('/en/');
  });
});
```

- [ ] **Step 3: Run tests — expect FAIL**

```bash
npm run test
```
Expected: tests fail with "Cannot find module './utils'".

- [ ] **Step 4: Write utils.ts (minimal)**

Create `src/i18n/utils.ts`:
```ts
import { DEFAULT_LOCALE, isLocale, type Locale } from './locales';

export function getLocaleFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split('/');
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

export function switchLocaleUrl(currentPath: string, target: Locale): string {
  const parts = currentPath.split('/');
  if (parts.length >= 2 && isLocale(parts[1])) {
    parts[1] = target;
    return parts.join('/');
  }
  return `/${target}${currentPath}`;
}

export function localizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `/${locale}/`;
  return `/${locale}${normalized}`;
}
```

- [ ] **Step 5: Run tests — expect PASS**

```bash
npm run test
```
Expected: all 8 tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/i18n/locales.ts src/i18n/utils.ts src/i18n/utils.test.ts
git commit -m "feat(i18n): add locale utils with vitest tests"
```

---

### Task 0.7: Create UI string dictionary

**Files:**
- Create: `src/i18n/ui.ts`

- [ ] **Step 1: Write ui.ts**

Create `src/i18n/ui.ts`:
```ts
import type { Locale } from './locales';

export const ui: Record<Locale, Record<string, string>> = {
  cn: {
    'nav.home':       '首页',
    'nav.solutions':  '解决方案',
    'nav.products':   '产品',
    'nav.research':   '研究',
    'nav.about':      '关于',
    'nav.contact':    '联系',
    'nav.blog':       '博客',

    'hero.eyebrow':  '— 手术 AI 基础设施 —',
    'hero.title1':   '为手术机器人',
    'hero.title2':   '构建感知与决策',
    'hero.subtitle': '从医学影像分割,到手术场景理解 — 9 个开源项目,一套完整的手术 AI 基础设施。',
    'hero.cta.primary':   '查看产品矩阵 →',
    'hero.cta.secondary': '了解技术哲学',

    'status.projects': '开源项目',
    'status.tests':    '测试用例',
    'status.models':   '模型',
    'status.uptime':   '可用率',

    'home.solutions.title':    '为谁服务',
    'home.solutions.subtitle': '一份能力,两种视角:医院按场景看,工程师按项目看。',

    'home.products.title':    '产品矩阵',
    'home.products.subtitle': '横跨医疗 AI、平台基础设施和开发者工具。',

    'home.research.title':    '我们的方法',
    'home.research.subtitle': '策展 → 内化 → 模块化 → 进化。每个能力都是一个可复用模块。',
    'home.research.cta':      '了解更多 →',

    'home.cta.title':    '希望合作?',
    'home.cta.subtitle': '无论你来自医院、研究机构或技术伙伴 — 欢迎讨论我们如何推进手术智能。',
    'home.cta.button1':  '联系我们',
    'home.cta.button2':  '查看 GitHub',

    'category.medical':  '医疗 AI',
    'category.platform': '平台',
    'category.tools':    '工具',
    'category.physical': '物理 AI',

    'status.available':   '已上线',
    'status.development': '开发中',
    'status.planned':     '规划中',

    'common.viewMore':    '查看详情',
    'common.backToList':  '← 返回列表',
    'common.viewOnGithub': '在 GitHub 查看',
    'common.relatedProducts':  '相关产品',
    'common.relatedSolutions': '相关解决方案',
  },
  en: {
    'nav.home':       'Home',
    'nav.solutions':  'Solutions',
    'nav.products':   'Products',
    'nav.research':   'Research',
    'nav.about':      'About',
    'nav.contact':    'Contact',
    'nav.blog':       'Blog',

    'hero.eyebrow':  '— SURGICAL AI INFRASTRUCTURE —',
    'hero.title1':   'Building perception and',
    'hero.title2':   'decision-making for surgery',
    'hero.subtitle': 'From medical image segmentation to surgical scene understanding — 9 open-source projects, one complete surgical AI infrastructure.',
    'hero.cta.primary':   'View Products →',
    'hero.cta.secondary': 'Our Philosophy',

    'status.projects': 'Projects',
    'status.tests':    'Tests',
    'status.models':   'Models',
    'status.uptime':   'Uptime',

    'home.solutions.title':    'Who we serve',
    'home.solutions.subtitle': 'Same capabilities, two views: hospitals by scenario, engineers by project.',

    'home.products.title':    'Product Matrix',
    'home.products.subtitle': 'Spanning medical AI, platform infrastructure, and developer tools.',

    'home.research.title':    'Our Method',
    'home.research.subtitle': 'Curate → Learn → Modularize → Evolve. Every capability is a reusable module.',
    'home.research.cta':      'Learn more →',

    'home.cta.title':    'Interested in collaboration?',
    'home.cta.subtitle': "Whether you're a hospital, research institution, or technology partner — we'd love to discuss how to advance surgical intelligence.",
    'home.cta.button1':  'Get in Touch',
    'home.cta.button2':  'Explore GitHub',

    'category.medical':  'Medical AI',
    'category.platform': 'Platform',
    'category.tools':    'Tools',
    'category.physical': 'Physical AI',

    'status.available':   'Available',
    'status.development': 'In Development',
    'status.planned':     'Planned',

    'common.viewMore':    'View Details',
    'common.backToList':  '← Back',
    'common.viewOnGithub': 'View on GitHub',
    'common.relatedProducts':  'Related Products',
    'common.relatedSolutions': 'Related Solutions',
  },
};

export function t(locale: Locale, key: string): string {
  return ui[locale]?.[key] ?? ui.cn[key] ?? key;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/i18n/ui.ts
git commit -m "feat(i18n): add UI string dictionary (cn + en)"
```

---

### Task 0.8: Update content collection schema

**Files:**
- Create: `src/content/config.ts`

- [ ] **Step 1: Write config.ts**

Create `src/content/config.ts`:
```ts
import { defineCollection, z } from 'astro:content';

const products = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['Medical AI', 'Platform', 'Tools', 'Physical']),
    domain: z.enum(['medical', 'platform', 'tools']),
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
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    audience: z.array(z.enum(['hospital', 'investor', 'partner', 'developer'])),
    products: z.array(z.string()),
    problem: z.string(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).default([]),
    heroImage: z.string().optional(),
    order: z.number().default(10),
  }),
});

export const collections = { products, solutions };
```

- [ ] **Step 2: Verify schema compiles**

```bash
npx astro sync
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/content/config.ts
git commit -m "feat(content): extend schema with domain + metrics + relatedSolutions; add solutions collection"
```

---

### Task 0.9: Add lib/locale.ts helper

**Files:**
- Create: `src/lib/locale.ts`
- Create: `src/lib/locale.test.ts`

- [ ] **Step 1: Write locale.test.ts (FAILING)**

Create `src/lib/locale.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { detectBrowserLocale } from './locale';

describe('detectBrowserLocale', () => {
  it('returns cn for Chinese accept-language', () => {
    expect(detectBrowserLocale('zh-CN,zh;q=0.9,en;q=0.8')).toBe('cn');
  });
  it('returns en for English accept-language', () => {
    expect(detectBrowserLocale('en-US,en;q=0.9')).toBe('en');
  });
  it('returns cn (default) when undefined', () => {
    expect(detectBrowserLocale(undefined)).toBe('cn');
  });
  it('returns cn (default) for unsupported languages', () => {
    expect(detectBrowserLocale('fr-FR,fr;q=0.9')).toBe('cn');
  });
});
```

- [ ] **Step 2: Write locale.ts (minimal)**

Create `src/lib/locale.ts`:
```ts
import { DEFAULT_LOCALE, type Locale } from '../i18n/locales';

export function detectBrowserLocale(acceptLanguage?: string): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const lowered = acceptLanguage.toLowerCase();
  if (lowered.startsWith('zh') || lowered.includes(',zh')) return 'cn';
  if (lowered.startsWith('en') || lowered.includes(',en')) return 'en';
  return DEFAULT_LOCALE;
}
```

- [ ] **Step 3: Run tests**

```bash
npm run test
```
Expected: all tests pass.

- [ ] **Step 4: Commit**

```bash
git add src/lib/locale.ts src/lib/locale.test.ts
git commit -m "feat(lib): add browser locale detection with tests"
```

---

### Task 0.10: Add lib/solutions.ts helper

**Files:**
- Create: `src/lib/solutions.ts`

- [ ] **Step 1: Write solutions.ts**

Create `src/lib/solutions.ts`:
```ts
import { getCollection, type CollectionEntry } from 'astro:content';

export async function getSolutionsForProduct(productSlug: string): Promise<CollectionEntry<'solutions'>[]> {
  const all = await getCollection('solutions');
  return all.filter(s => s.data.products.includes(productSlug));
}

export async function getProductsForSolution(solutionSlug: string): Promise<string[]> {
  const all = await getCollection('solutions');
  const found = all.find(s => s.id === solutionSlug || s.id.endsWith('/' + solutionSlug));
  return found?.data.products ?? [];
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/solutions.ts
git commit -m "feat(lib): add solutions/products cross-reference helpers"
```

---

### Task 0.11: Add lib/github.ts (with sync test)

**Files:**
- Create: `src/lib/github.ts`

- [ ] **Step 1: Write github.ts**

Create `src/lib/github.ts`:
```ts
type RepoStats = { stars: number; updated: string | null };

const cache = new Map<string, RepoStats>();

export async function getRepoStats(owner: string, repo: string): Promise<RepoStats> {
  const key = `${owner}/${repo}`;
  if (cache.has(key)) return cache.get(key)!;

  try {
    const res = await fetch(`https://api.github.com/repos/${key}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) {
      const fallback = { stars: 0, updated: null };
      cache.set(key, fallback);
      return fallback;
    }
    const data: any = await res.json();
    const stats = { stars: data.stargazers_count ?? 0, updated: data.updated_at ?? null };
    cache.set(key, stats);
    return stats;
  } catch {
    const fallback = { stars: 0, updated: null };
    cache.set(key, fallback);
    return fallback;
  }
}

export function parseGithubUrl(url: string): { owner: string; repo: string } | null {
  const m = url.match(/github\.com\/([^/]+)\/([^/]+?)(?:\.git|\/|$)/);
  if (!m) return null;
  return { owner: m[1], repo: m[2] };
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/github.ts
git commit -m "feat(lib): add GitHub repo stats fetcher with in-process cache"
```

---

### Task 0.12: Create BaseLayout

**Files:**
- Create: `src/layouts/BaseLayout.astro`

- [ ] **Step 1: Write BaseLayout.astro**

Create `src/layouts/BaseLayout.astro`:
```astro
---
import '../styles/global.css';
import Nav from '../components/layout/Nav.astro';
import Footer from '../components/layout/Footer.astro';
import { getLocaleFromUrl } from '../i18n/utils';
import type { Locale } from '../i18n/locales';

interface Props {
  title: string;
  description?: string;
  locale?: Locale;
}

const locale = Astro.props.locale ?? getLocaleFromUrl(Astro.url);
const { title, description = 'CazzTech — Surgical AI Infrastructure' } = Astro.props;
const fullTitle = `${title} | CazzTech`;
---

<!doctype html>
<html lang={locale === 'cn' ? 'zh-CN' : 'en'}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <title>{fullTitle}</title>
    <meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content={locale === 'cn' ? 'zh_CN' : 'en_US'} />
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
  </head>
  <body class="bg-bg-base text-text-primary">
    <Nav locale={locale} currentPath={Astro.url.pathname} />
    <main>
      <slot />
    </main>
    <Footer locale={locale} />
  </body>
</html>
```

- [ ] **Step 2: Create stub Nav and Footer to avoid build error**

Create `src/components/layout/Nav.astro`:
```astro
---
import type { Locale } from '../../i18n/locales';
interface Props { locale: Locale; currentPath: string; }
const { locale, currentPath } = Astro.props;
---
<nav>NAV stub ({locale} @ {currentPath})</nav>
```

Create `src/components/layout/Footer.astro`:
```astro
---
import type { Locale } from '../../i18n/locales';
interface Props { locale: Locale; }
const { locale } = Astro.props;
---
<footer>FOOTER stub ({locale})</footer>
```

- [ ] **Step 3: Commit**

```bash
git add src/layouts/BaseLayout.astro src/components/layout/Nav.astro src/components/layout/Footer.astro
git commit -m "feat(layout): add BaseLayout + Nav/Footer stubs"
```

---

### Task 0.13: Create root redirect and empty locale pages

**Files:**
- Create: `src/pages/index.astro`
- Create: `src/pages/[locale]/index.astro`

- [ ] **Step 1: Write root redirect**

Create `src/pages/index.astro`:
```astro
---
return Astro.redirect('/cn/');
---
```

- [ ] **Step 2: Write locale stub home**

Create `src/pages/[locale]/index.astro`:
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { LOCALES, type Locale } from '../../i18n/locales';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };
---
<BaseLayout title="Home" locale={locale}>
  <h1 class="text-4xl p-12">Home stub — {locale}</h1>
</BaseLayout>
```

- [ ] **Step 3: Verify dev server**

```bash
npm run dev &
sleep 5
curl -s http://localhost:4321/ -I | head -3
curl -s http://localhost:4321/cn/ | grep -c "Home stub"
pkill -f "astro dev"
```
Expected: root returns 302 redirect; `/cn/` returns page containing "Home stub".

- [ ] **Step 4: Commit**

```bash
git add src/pages/index.astro src/pages/[locale]/index.astro
git commit -m "feat(routing): add root redirect + stub locale home"
```

---

## Phase 1 — Component Library (target 1.5 days)

Each component task pattern:
1. Create component file
2. Add entry to `/components` preview page
3. Verify visually in dev server
4. Commit

### Task 1.0: Create `/components` preview page

**Files:**
- Create: `src/pages/components.astro`

- [ ] **Step 1: Write empty preview page**

Create `src/pages/components.astro`:
```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Components Preview" locale="en">
  <div class="max-w-6xl mx-auto px-6 py-16 space-y-24">
    <header>
      <h1 class="text-5xl font-extrabold mb-2">Component Library</h1>
      <p class="text-text-secondary">Visual preview of all CazzTech UI components (dev only).</p>
    </header>

    <!-- Components will be added here in subsequent tasks -->
  </div>
</BaseLayout>
```

- [ ] **Step 2: Verify**

```bash
npm run dev &
sleep 4
curl -s http://localhost:4321/components | grep -c "Component Library"
pkill -f "astro dev"
```
Expected: 1.

- [ ] **Step 3: Commit**

```bash
git add src/pages/components.astro
git commit -m "feat(preview): scaffold /components preview page"
```

---

### Task 1.1: Section primitive

**Files:**
- Create: `src/components/primitives/Section.astro`
- Modify: `src/pages/components.astro`

- [ ] **Step 1: Write Section.astro**

Create `src/components/primitives/Section.astro`:
```astro
---
interface Props {
  tone?: 'default' | 'muted' | 'accent';
  bordered?: boolean;
  class?: string;
}
const { tone = 'default', bordered = false, class: extra = '' } = Astro.props;

const toneClass = {
  default: '',
  muted: 'bg-bg-raised/40',
  accent: 'relative',
}[tone];

const borderClass = bordered ? 'border-t border-border-subtle' : '';
---

<section class={`w-full ${toneClass} ${borderClass} ${extra}`}>
  {tone === 'accent' && (
    <div class="absolute inset-0 pointer-events-none opacity-30" style="background: radial-gradient(ellipse at center top, rgba(96,165,250,0.15), transparent 60%);" />
  )}
  <div class="relative">
    <slot />
  </div>
</section>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro` — insert before `</div>` of the outer wrapper:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Section</h2>
      <Section tone="default" class="py-8"><div class="px-6">default tone</div></Section>
      <Section tone="muted" class="py-8 mt-4"><div class="px-6">muted tone</div></Section>
      <Section tone="accent" class="py-8 mt-4"><div class="px-6">accent tone with radial glow</div></Section>
    </section>
```
And at the top frontmatter, import:
```astro
import Section from '../components/primitives/Section.astro';
```

- [ ] **Step 3: Verify visually**

```bash
npm run dev
```
Open `http://localhost:4321/components`, verify 3 sections render with distinct tones.

- [ ] **Step 4: Commit**

```bash
git add src/components/primitives/Section.astro src/pages/components.astro
git commit -m "feat(components): add Section primitive"
```

---

### Task 1.2: Container primitive

**Files:**
- Create: `src/components/primitives/Container.astro`
- Modify: `src/pages/components.astro`

- [ ] **Step 1: Write Container.astro**

Create `src/components/primitives/Container.astro`:
```astro
---
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'full';
  class?: string;
}
const { size = 'lg', class: extra = '' } = Astro.props;
const sizeClass = {
  sm: 'max-w-3xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  full: 'max-w-full',
}[size];
---
<div class={`${sizeClass} mx-auto px-6 ${extra}`}>
  <slot />
</div>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Add to frontmatter: `import Container from '../components/primitives/Container.astro';`
- Add section after Section preview:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Container</h2>
      <Container size="sm"><div class="bg-bg-raised p-4 rounded">sm (max-w-3xl)</div></Container>
      <Container size="md" class="mt-2"><div class="bg-bg-raised p-4 rounded">md (max-w-4xl)</div></Container>
      <Container size="lg" class="mt-2"><div class="bg-bg-raised p-4 rounded">lg (max-w-6xl)</div></Container>
    </section>
```

- [ ] **Step 3: Verify** in browser, then **Commit**

```bash
git add src/components/primitives/Container.astro src/pages/components.astro
git commit -m "feat(components): add Container primitive"
```

---

### Task 1.3: Button primitive

**Files:**
- Create: `src/components/primitives/Button.astro`

- [ ] **Step 1: Write Button.astro**

Create `src/components/primitives/Button.astro`:
```astro
---
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  class?: string;
}
const { variant = 'primary', size = 'md', href, external = false, class: extra = '' } = Astro.props;

const variantClass = {
  primary: 'text-white font-semibold',
  secondary: 'border border-border-strong text-text-primary hover:border-brand-medical',
  ghost: 'text-text-secondary hover:text-text-primary',
}[variant];

const sizeClass = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3',
  lg: 'px-8 py-4 text-lg',
}[size];

const baseClass = 'inline-flex items-center gap-2 rounded-lg transition-all duration-300';
const primaryStyle = variant === 'primary'
  ? 'background: linear-gradient(135deg, #60a5fa, #a78bfa); box-shadow: 0 8px 24px rgba(96,165,250,0.25);'
  : '';

const Tag = href ? 'a' : 'button';
const linkProps = href ? { href, ...(external ? { target: '_blank', rel: 'noopener' } : {}) } : {};
---
<Tag class={`${baseClass} ${variantClass} ${sizeClass} ${extra}`} style={primaryStyle} {...linkProps}>
  <slot />
</Tag>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import Button from '../components/primitives/Button.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Button</h2>
      <div class="flex gap-4 flex-wrap">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="primary" size="lg" href="/cn/">Large with href</Button>
        <Button variant="secondary" size="sm">Small</Button>
      </div>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/primitives/Button.astro src/pages/components.astro
git commit -m "feat(components): add Button primitive (3 variants × 3 sizes)"
```

---

### Task 1.4: Badge primitive

**Files:**
- Create: `src/components/primitives/Badge.astro`

- [ ] **Step 1: Write Badge.astro**

Create `src/components/primitives/Badge.astro`:
```astro
---
interface Props {
  variant?: 'category' | 'status' | 'tech' | 'domain';
  tone?: 'medical' | 'platform' | 'tools' | 'live' | 'dev' | 'planned' | 'neutral';
  class?: string;
}
const { variant = 'category', tone = 'neutral', class: extra = '' } = Astro.props;

const toneStyle: Record<string, string> = {
  medical:  'background: rgba(96,165,250,0.1); color: #60a5fa; border-color: rgba(96,165,250,0.3);',
  platform: 'background: rgba(167,139,250,0.1); color: #a78bfa; border-color: rgba(167,139,250,0.3);',
  tools:    'background: rgba(244,114,182,0.1); color: #f472b6; border-color: rgba(244,114,182,0.3);',
  live:     'background: rgba(34,197,94,0.1); color: #22c55e; border-color: rgba(34,197,94,0.3);',
  dev:      'background: rgba(245,158,11,0.1); color: #f59e0b; border-color: rgba(245,158,11,0.3);',
  planned:  'background: rgba(100,116,139,0.1); color: #94a3b8; border-color: rgba(100,116,139,0.3);',
  neutral:  'background: rgba(255,255,255,0.04); color: #94a3b8; border-color: rgba(255,255,255,0.08);',
};

const sizeClass = variant === 'tech'
  ? 'text-xs font-mono px-3 py-1.5'
  : 'text-xs font-medium px-2.5 py-1';
---
<span class={`inline-flex items-center gap-1 rounded-full border ${sizeClass} ${extra}`} style={toneStyle[tone]}>
  {variant === 'status' && <span class="w-1.5 h-1.5 rounded-full" style="background: currentColor;" />}
  <slot />
</span>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import Badge from '../components/primitives/Badge.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Badge</h2>
      <div class="flex gap-2 flex-wrap mb-4">
        <Badge variant="category" tone="medical">Medical AI</Badge>
        <Badge variant="category" tone="platform">Platform</Badge>
        <Badge variant="category" tone="tools">Tools</Badge>
      </div>
      <div class="flex gap-2 flex-wrap mb-4">
        <Badge variant="status" tone="live">Available</Badge>
        <Badge variant="status" tone="dev">In Development</Badge>
        <Badge variant="status" tone="planned">Planned</Badge>
      </div>
      <div class="flex gap-2 flex-wrap">
        <Badge variant="tech">PyTorch</Badge>
        <Badge variant="tech">MONAI</Badge>
        <Badge variant="tech">FastAPI</Badge>
      </div>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/primitives/Badge.astro src/pages/components.astro
git commit -m "feat(components): add Badge primitive (category/status/tech variants)"
```

---

### Task 1.5: Card primitive

**Files:**
- Create: `src/components/primitives/Card.astro`

- [ ] **Step 1: Write Card.astro**

Create `src/components/primitives/Card.astro`:
```astro
---
interface Props {
  accent?: 'medical' | 'platform' | 'tools' | 'neutral';
  href?: string;
  class?: string;
}
const { accent = 'neutral', href, class: extra = '' } = Astro.props;

const accentGlow: Record<string, string> = {
  medical:  'rgba(96,165,250,0.25)',
  platform: 'rgba(167,139,250,0.25)',
  tools:    'rgba(244,114,182,0.25)',
  neutral:  'rgba(255,255,255,0.08)',
};

const baseClass = 'block p-6 rounded-xl bg-bg-raised border border-border-subtle transition-all duration-300 group';
const hoverStyle = `--hover-glow: ${accentGlow[accent]};`;
const Tag = href ? 'a' : 'div';
---
<Tag href={href} class={`${baseClass} ${extra} hover:border-[var(--hover-glow)] hover:shadow-[0_0_24px_var(--hover-glow)]`} style={hoverStyle}>
  <slot />
</Tag>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import Card from '../components/primitives/Card.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Card</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card accent="medical">
          <h3 class="font-semibold mb-2">Medical accent</h3>
          <p class="text-sm text-text-secondary">Hover for glow effect.</p>
        </Card>
        <Card accent="platform" href="#">
          <h3 class="font-semibold mb-2">Platform accent (link)</h3>
          <p class="text-sm text-text-secondary">Clickable card.</p>
        </Card>
        <Card accent="tools">
          <h3 class="font-semibold mb-2">Tools accent</h3>
          <p class="text-sm text-text-secondary">Hover for pink glow.</p>
        </Card>
      </div>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/primitives/Card.astro src/pages/components.astro
git commit -m "feat(components): add Card primitive with domain accent glow"
```

---

### Task 1.6: Stat composite

**Files:**
- Create: `src/components/composites/Stat.astro`

- [ ] **Step 1: Write Stat.astro**

Create `src/components/composites/Stat.astro`:
```astro
---
interface Props {
  label: string;
  value: string;
  tone?: 'medical' | 'platform' | 'tools' | 'live' | 'neutral';
  trend?: string;
  class?: string;
}
const { label, value, tone = 'neutral', trend, class: extra = '' } = Astro.props;

const toneColor: Record<string, string> = {
  medical:  '#60a5fa',
  platform: '#a78bfa',
  tools:    '#f472b6',
  live:     '#22c55e',
  neutral:  '#f1f5f9',
};
---
<div class={`p-4 rounded-lg bg-white/[0.03] border border-border-subtle ${extra}`}>
  <div class="font-mono text-xs uppercase text-text-tertiary tracking-wider mb-1">{label}</div>
  <div class="font-mono text-2xl font-bold" style={`color: ${toneColor[tone]}`}>{value}</div>
  {trend && <div class="font-mono text-xs text-text-tertiary mt-1">{trend}</div>}
</div>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import Stat from '../components/composites/Stat.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Stat</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Stat label="PROJECTS" value="9" tone="live" />
        <Stat label="TESTS" value="83" tone="medical" />
        <Stat label="MODELS" value="12" tone="platform" trend="+3 this month" />
        <Stat label="UPTIME" value="99.9%" tone="neutral" />
      </div>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/composites/Stat.astro src/pages/components.astro
git commit -m "feat(components): add Stat composite"
```

---

### Task 1.7: LinkArrow composite

**Files:**
- Create: `src/components/composites/LinkArrow.astro`

- [ ] **Step 1: Write LinkArrow.astro**

Create `src/components/composites/LinkArrow.astro`:
```astro
---
interface Props {
  href: string;
  external?: boolean;
  class?: string;
}
const { href, external = false, class: extra = '' } = Astro.props;
const linkProps = external ? { target: '_blank', rel: 'noopener' } : {};
---
<a href={href} {...linkProps} class={`inline-flex items-center gap-1 text-brand-medical hover:gap-2 transition-all group ${extra}`}>
  <slot />
  <span class="transition-transform group-hover:translate-x-0.5">→</span>
</a>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import LinkArrow from '../components/composites/LinkArrow.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">LinkArrow</h2>
      <div class="space-y-2">
        <LinkArrow href="/cn/products">View products</LinkArrow><br/>
        <LinkArrow href="https://github.com" external>External link</LinkArrow>
      </div>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/composites/LinkArrow.astro src/pages/components.astro
git commit -m "feat(components): add LinkArrow composite"
```

---

### Task 1.8: Timeline composite

**Files:**
- Create: `src/components/composites/Timeline.astro`

- [ ] **Step 1: Write Timeline.astro**

Create `src/components/composites/Timeline.astro`:
```astro
---
interface Entry {
  date: string;
  title: string;
  description?: string;
}
interface Props {
  entries: Entry[];
}
const { entries } = Astro.props;
---
<ol class="relative border-l border-border-subtle pl-6 space-y-8">
  {entries.map(entry => (
    <li class="relative">
      <span class="absolute -left-[1.875rem] top-1.5 w-3 h-3 rounded-full bg-brand-medical shadow-[0_0_12px_rgba(96,165,250,0.6)]" />
      <div class="font-mono text-xs text-text-tertiary uppercase tracking-wider">{entry.date}</div>
      <div class="font-semibold text-text-primary mt-1">{entry.title}</div>
      {entry.description && <p class="text-sm text-text-secondary mt-1">{entry.description}</p>}
    </li>
  ))}
</ol>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import Timeline from '../components/composites/Timeline.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Timeline</h2>
      <Timeline entries={[
        { date: '2024 Q1', title: 'CazzSegmentator open-sourced', description: 'Multi-model orchestration for CT segmentation.' },
        { date: '2024 Q3', title: 'CazzPhantom released', description: '3D-printable anatomical models from CT.' },
        { date: '2025 Q1', title: 'CazzAgent framework', description: 'Pipeline + Graph multi-agent engine.' },
        { date: '2026 Q2', title: 'CazzTech.com launched' },
      ]} />
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/composites/Timeline.astro src/pages/components.astro
git commit -m "feat(components): add Timeline composite"
```

---

### Task 1.9: CodeBlock composite

**Files:**
- Create: `src/components/composites/CodeBlock.astro`

- [ ] **Step 1: Write CodeBlock.astro**

Create `src/components/composites/CodeBlock.astro`:
```astro
---
interface Props {
  language?: string;
  filename?: string;
}
const { language = 'bash', filename } = Astro.props;
---
<div class="rounded-lg overflow-hidden border border-border-subtle bg-bg-elevate">
  {filename && (
    <div class="px-4 py-2 border-b border-border-subtle flex items-center gap-2 text-xs">
      <span class="font-mono text-text-tertiary">{filename}</span>
      <span class="ml-auto font-mono text-text-tertiary uppercase">{language}</span>
    </div>
  )}
  <pre class="p-4 overflow-x-auto font-mono text-sm leading-relaxed"><code><slot /></code></pre>
</div>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import CodeBlock from '../components/composites/CodeBlock.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">CodeBlock</h2>
      <CodeBlock language="python" filename="cazz_agent/runner.py">
{`from cazz_agent import AgentRunner, ToolRegistry

registry = ToolRegistry()
runner = AgentRunner(registry, llm_config=cfg)
result = runner.run("Find recent papers on liver segmentation")`}
      </CodeBlock>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/composites/CodeBlock.astro src/pages/components.astro
git commit -m "feat(components): add CodeBlock composite"
```

---

### Task 1.10: LangSwitcher composite

**Files:**
- Create: `src/components/composites/LangSwitcher.astro`

- [ ] **Step 1: Write LangSwitcher.astro**

Create `src/components/composites/LangSwitcher.astro`:
```astro
---
import { LOCALES, LOCALE_LABELS, type Locale } from '../../i18n/locales';
import { switchLocaleUrl } from '../../i18n/utils';

interface Props {
  current: Locale;
  path: string;
  class?: string;
}
const { current, path, class: extra = '' } = Astro.props;
---
<div class={`flex items-center gap-1 ${extra}`}>
  {LOCALES.map(loc => (
    <a
      href={switchLocaleUrl(path, loc)}
      class={`px-2 py-1 text-xs font-mono rounded transition-colors ${loc === current ? 'text-text-primary bg-white/5' : 'text-text-tertiary hover:text-text-primary'}`}
      aria-current={loc === current ? 'page' : undefined}
    >
      {LOCALE_LABELS[loc]}
    </a>
  ))}
</div>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import LangSwitcher from '../components/composites/LangSwitcher.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">LangSwitcher</h2>
      <LangSwitcher current="en" path="/en/products" />
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/composites/LangSwitcher.astro src/pages/components.astro
git commit -m "feat(components): add LangSwitcher composite"
```

---

### Task 1.11: GridBackground signature

**Files:**
- Create: `src/components/signature/GridBackground.astro`

- [ ] **Step 1: Write GridBackground.astro**

Create `src/components/signature/GridBackground.astro`:
```astro
---
interface Props {
  size?: number;
  opacity?: number;
  fade?: boolean;
  class?: string;
}
const { size = 40, opacity = 0.04, fade = true, class: extra = '' } = Astro.props;
const maskStyle = fade
  ? 'mask-image: radial-gradient(ellipse at center, black 40%, transparent 75%); -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 75%);'
  : '';
---
<div
  class={`absolute inset-0 pointer-events-none ${extra}`}
  style={`background-image: linear-gradient(rgba(255,255,255,${opacity}) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,${opacity}) 1px, transparent 1px); background-size: ${size}px ${size}px; ${maskStyle}`}
/>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import GridBackground from '../components/signature/GridBackground.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">GridBackground</h2>
      <div class="relative h-48 rounded-lg overflow-hidden border border-border-subtle">
        <GridBackground />
        <div class="relative flex items-center justify-center h-full">
          <span class="text-text-secondary">Content over grid</span>
        </div>
      </div>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/signature/GridBackground.astro src/pages/components.astro
git commit -m "feat(components): add GridBackground signature"
```

---

### Task 1.12: StatusBar signature

**Files:**
- Create: `src/components/signature/StatusBar.astro`

- [ ] **Step 1: Write StatusBar.astro**

Create `src/components/signature/StatusBar.astro`:
```astro
---
import Stat from '../composites/Stat.astro';
import { t } from '../../i18n/ui';
import type { Locale } from '../../i18n/locales';

interface Props {
  locale: Locale;
  projects?: number;
  tests?: number;
  models?: number;
  uptime?: string;
}
const {
  locale,
  projects = 9,
  tests = 83,
  models = 12,
  uptime = '99.9%',
} = Astro.props;
---
<div class="relative">
  <div class="absolute -inset-y-2 inset-x-0 bg-gradient-to-r from-transparent via-brand-medical/10 to-transparent blur-xl" />
  <div class="relative grid grid-cols-2 md:grid-cols-4 gap-3 p-4 rounded-xl bg-bg-glass border border-border-subtle backdrop-blur-md">
    <Stat label={t(locale, 'status.projects')} value={String(projects)} tone="live" />
    <Stat label={t(locale, 'status.tests')} value={String(tests)} tone="medical" />
    <Stat label={t(locale, 'status.models')} value={String(models)} tone="platform" />
    <Stat label={t(locale, 'status.uptime')} value={uptime} tone="neutral" />
  </div>
</div>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import StatusBar from '../components/signature/StatusBar.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">StatusBar</h2>
      <StatusBar locale="en" />
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/signature/StatusBar.astro src/pages/components.astro
git commit -m "feat(components): add StatusBar signature"
```

---

### Task 1.13: WireframeOrbit signature (Hero centerpiece)

**Files:**
- Create: `src/components/signature/WireframeOrbit.astro`

- [ ] **Step 1: Write WireframeOrbit.astro**

Create `src/components/signature/WireframeOrbit.astro`:
```astro
---
interface Props {
  size?: number;
  class?: string;
}
const { size = 360, class: extra = '' } = Astro.props;
---
<div class={`relative ${extra}`} style={`width: ${size}px; height: ${size}px;`} aria-hidden="true">
  <div class="orbit absolute inset-0">
    <svg viewBox="-100 -100 200 200" class="w-full h-full overflow-visible">
      <defs>
        <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(96,165,250,0.18)" />
          <stop offset="60%" stop-color="rgba(167,139,250,0.08)" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
        <linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.6" />
          <stop offset="50%" stop-color="#a78bfa" stop-opacity="0.5" />
          <stop offset="100%" stop-color="#f472b6" stop-opacity="0.4" />
        </linearGradient>
      </defs>

      <!-- glow -->
      <circle cx="0" cy="0" r="95" fill="url(#orbitGlow)" />

      <!-- equator -->
      <ellipse cx="0" cy="0" rx="80" ry="80" fill="none" stroke="url(#orbitStroke)" stroke-width="0.6" opacity="0.9" />

      <!-- longitude lines (rotated ellipses) -->
      <g stroke="url(#orbitStroke)" stroke-width="0.4" fill="none" opacity="0.6">
        <ellipse cx="0" cy="0" rx="20" ry="80" />
        <ellipse cx="0" cy="0" rx="40" ry="80" />
        <ellipse cx="0" cy="0" rx="60" ry="80" />
        <ellipse cx="0" cy="0" rx="80" ry="80" transform="rotate(90)" />
        <ellipse cx="0" cy="0" rx="20" ry="80" transform="rotate(90)" />
        <ellipse cx="0" cy="0" rx="40" ry="80" transform="rotate(90)" />
        <ellipse cx="0" cy="0" rx="60" ry="80" transform="rotate(90)" />
      </g>

      <!-- latitude rings (squashed ellipses) -->
      <g stroke="url(#orbitStroke)" stroke-width="0.3" fill="none" opacity="0.4">
        <ellipse cx="0" cy="-40" rx="68" ry="6" />
        <ellipse cx="0" cy="-20" rx="78" ry="8" />
        <ellipse cx="0" cy="0" rx="80" ry="10" />
        <ellipse cx="0" cy="20" rx="78" ry="8" />
        <ellipse cx="0" cy="40" rx="68" ry="6" />
      </g>

      <!-- data points -->
      <g class="orbit-points">
        <circle cx="40" cy="-30" r="2.5" fill="#60a5fa" class="pulse-1" />
        <circle cx="-50" cy="20" r="2" fill="#a78bfa" class="pulse-2" />
        <circle cx="30" cy="50" r="2.2" fill="#f472b6" class="pulse-3" />
        <circle cx="-25" cy="-55" r="1.8" fill="#22c55e" class="pulse-4" />
        <circle cx="65" cy="15" r="1.5" fill="#60a5fa" class="pulse-5" />
        <circle cx="-65" cy="-15" r="1.5" fill="#a78bfa" class="pulse-6" />
      </g>
    </svg>
  </div>
</div>

<style>
  .orbit {
    animation: orbit-spin 32s linear infinite;
    transform-style: preserve-3d;
  }
  @keyframes orbit-spin {
    from { transform: rotateZ(0deg); }
    to   { transform: rotateZ(360deg); }
  }

  .pulse-1, .pulse-2, .pulse-3, .pulse-4, .pulse-5, .pulse-6 {
    filter: drop-shadow(0 0 6px currentColor);
    animation: pulse 3s ease-in-out infinite;
  }
  .pulse-1 { animation-delay: 0s;   }
  .pulse-2 { animation-delay: 0.5s; }
  .pulse-3 { animation-delay: 1.0s; }
  .pulse-4 { animation-delay: 1.5s; }
  .pulse-5 { animation-delay: 2.0s; }
  .pulse-6 { animation-delay: 2.5s; }

  @keyframes pulse {
    0%, 100% { opacity: 0.5; r: 1.5; }
    50%      { opacity: 1;   r: 3;   }
  }

  @media (prefers-reduced-motion: reduce) {
    .orbit { animation: none; }
    .pulse-1, .pulse-2, .pulse-3, .pulse-4, .pulse-5, .pulse-6 { animation: none; }
  }
</style>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import WireframeOrbit from '../components/signature/WireframeOrbit.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">WireframeOrbit (Hero signature)</h2>
      <div class="flex justify-center p-12 bg-bg-raised rounded-lg">
        <WireframeOrbit size={320} />
      </div>
    </section>
```

- [ ] **Step 3: Verify visually**

Open `http://localhost:4321/components` and confirm:
- Wireframe sphere rotates (32s loop)
- 6 colored data points pulse at staggered delays
- No console errors

- [ ] **Step 4: Commit**

```bash
git add src/components/signature/WireframeOrbit.astro src/pages/components.astro
git commit -m "feat(components): add WireframeOrbit Hero signature (CSS 3D, 0 JS)"
```

---

### Task 1.14: SolutionTriad signature

**Files:**
- Create: `src/components/signature/SolutionTriad.astro`

- [ ] **Step 1: Write SolutionTriad.astro**

Create `src/components/signature/SolutionTriad.astro`:
```astro
---
import Card from '../primitives/Card.astro';
import LinkArrow from '../composites/LinkArrow.astro';
import { t } from '../../i18n/ui';
import { localizedPath } from '../../i18n/utils';
import type { Locale } from '../../i18n/locales';

interface Props {
  locale: Locale;
}
const { locale } = Astro.props;

const triad = [
  {
    domain: 'medical' as const,
    title: locale === 'cn' ? '医疗 AI 矩阵' : 'Medical AI Stack',
    desc: locale === 'cn'
      ? 'CT 多器官分割、内窥镜手术识别、3D 体膜重建。从影像到决策的全链路。'
      : 'CT segmentation, endoscopic recognition, 3D phantom — full chain from imaging to decision.',
    items: ['CazzSegmentator', 'CazzSurgery', 'CazzPhantom'],
  },
  {
    domain: 'platform' as const,
    title: locale === 'cn' ? '平台基础设施' : 'Platform Infrastructure',
    desc: locale === 'cn'
      ? 'AI 语音助手、私有知识库、多 Agent 编排框架。可复用的 AI 底座。'
      : 'Voice assistant, private KB, multi-agent orchestration — reusable AI foundations.',
    items: ['CazzAi', 'CazzKB', 'CazzAgent'],
  },
  {
    domain: 'tools' as const,
    title: locale === 'cn' ? '开发者工具' : 'Developer Tools',
    desc: locale === 'cn'
      ? 'AI 专利交底书 Agent、代码到专利转换器。提效放大器。'
      : 'Patent disclosure Agent, code-to-patent converter — productivity multipliers.',
    items: ['CazzPatent', 'CodePatentSkill'],
  },
];
---
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  {triad.map(group => (
    <Card accent={group.domain}>
      <div class="font-mono text-xs uppercase tracking-wider mb-3" style={`color: var(--brand-${group.domain})`}>
        {t(locale, `category.${group.domain}`)}
      </div>
      <h3 class="text-xl font-bold mb-3">{group.title}</h3>
      <p class="text-sm text-text-secondary mb-4">{group.desc}</p>
      <div class="flex flex-wrap gap-2 mb-4">
        {group.items.map(item => (
          <span class="font-mono text-xs text-text-tertiary">{item}</span>
        ))}
      </div>
      <LinkArrow href={localizedPath(locale, '/solutions')}>
        {locale === 'cn' ? '查看方案' : 'See solutions'}
      </LinkArrow>
    </Card>
  ))}
</div>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import SolutionTriad from '../components/signature/SolutionTriad.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">SolutionTriad</h2>
      <SolutionTriad locale="en" />
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/signature/SolutionTriad.astro src/pages/components.astro
git commit -m "feat(components): add SolutionTriad signature"
```

---

### Task 1.15: Quote signature

**Files:**
- Create: `src/components/signature/Quote.astro`

- [ ] **Step 1: Write Quote.astro**

Create `src/components/signature/Quote.astro`:
```astro
---
interface Props {
  source?: string;
  role?: string;
}
const { source, role } = Astro.props;
---
<blockquote class="relative pl-6 py-4">
  <div class="absolute left-0 top-0 bottom-0 w-[3px] rounded-full" style="background: linear-gradient(180deg, #60a5fa, #a78bfa, #f472b6);" />
  <div class="text-lg text-text-primary leading-relaxed italic">
    <slot />
  </div>
  {(source || role) && (
    <footer class="mt-3 text-sm">
      {source && <span class="text-text-secondary">— {source}</span>}
      {role && <span class="text-text-tertiary ml-2">{role}</span>}
    </footer>
  )}
</blockquote>
```

- [ ] **Step 2: Add to preview**

Edit `src/pages/components.astro`:
- Frontmatter: `import Quote from '../components/signature/Quote.astro';`
- Section:
```astro
    <section>
      <h2 class="text-2xl font-bold mb-4">Quote</h2>
      <Quote source="YangCazz" role="Founder, CazzTech">
        Every product we build is open-source at its core — transparency accelerates innovation in medical technology.
      </Quote>
    </section>
```

- [ ] **Step 3: Verify and commit**

```bash
git add src/components/signature/Quote.astro src/pages/components.astro
git commit -m "feat(components): add Quote signature"
```

---

### Task 1.16: Layout — full Nav (replace stub)

**Files:**
- Modify: `src/components/layout/Nav.astro`

- [ ] **Step 1: Replace Nav.astro**

Overwrite `src/components/layout/Nav.astro`:
```astro
---
import LangSwitcher from '../composites/LangSwitcher.astro';
import { t } from '../../i18n/ui';
import { localizedPath } from '../../i18n/utils';
import type { Locale } from '../../i18n/locales';

interface Props {
  locale: Locale;
  currentPath: string;
}
const { locale, currentPath } = Astro.props;

const navItems = [
  { key: 'nav.home',      path: '/' },
  { key: 'nav.solutions', path: '/solutions' },
  { key: 'nav.products',  path: '/products' },
  { key: 'nav.research',  path: '/research' },
  { key: 'nav.about',     path: '/about' },
  { key: 'nav.contact',   path: '/contact' },
];
---
<nav class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-bg-base/70 border-b border-border-subtle">
  <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
    <a href={localizedPath(locale, '/')} class="text-lg font-extrabold tracking-tight flex items-center gap-2">
      <span class="w-6 h-6 rounded-md" style="background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);" />
      <span class="text-text-primary">CazzTech</span>
    </a>

    <div class="hidden md:flex items-center gap-8">
      {navItems.map(item => (
        <a
          href={localizedPath(locale, item.path)}
          class="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          {t(locale, item.key)}
        </a>
      ))}
      <a
        href="https://yangcazz.github.io"
        target="_blank"
        rel="noopener"
        class="text-sm font-medium text-text-tertiary hover:text-text-primary transition-colors"
      >
        {t(locale, 'nav.blog')} ↗
      </a>
    </div>

    <div class="hidden md:flex items-center gap-3 pl-4 border-l border-border-subtle">
      <LangSwitcher current={locale} path={currentPath} />
    </div>

    <button class="md:hidden text-text-secondary" aria-label="Menu" id="mobile-menu-toggle">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  </div>

  <div id="mobile-menu" class="hidden md:hidden border-t border-border-subtle bg-bg-base">
    <div class="px-6 py-4 space-y-3">
      {navItems.map(item => (
        <a href={localizedPath(locale, item.path)} class="block text-sm text-text-secondary">
          {t(locale, item.key)}
        </a>
      ))}
      <div class="pt-3 border-t border-border-subtle">
        <LangSwitcher current={locale} path={currentPath} />
      </div>
    </div>
  </div>
</nav>

<script>
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  toggle?.addEventListener('click', () => menu?.classList.toggle('hidden'));
</script>
```

- [ ] **Step 2: Verify in browser**

Open `http://localhost:4321/cn/`, confirm nav shows: logo, 6 nav items, blog link, lang switcher. Click lang switcher → URL becomes `/en/`.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Nav.astro
git commit -m "feat(layout): full Nav with i18n + lang switcher + mobile menu"
```

---

### Task 1.17: Layout — full Footer (replace stub)

**Files:**
- Modify: `src/components/layout/Footer.astro`

- [ ] **Step 1: Replace Footer.astro**

Overwrite `src/components/layout/Footer.astro`:
```astro
---
import { t } from '../../i18n/ui';
import { localizedPath } from '../../i18n/utils';
import type { Locale } from '../../i18n/locales';

interface Props {
  locale: Locale;
}
const { locale } = Astro.props;
---
<footer class="mt-24 border-t border-border-subtle">
  <div class="max-w-6xl mx-auto px-6 py-12">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      <div class="col-span-2">
        <div class="flex items-center gap-2 mb-3">
          <span class="w-5 h-5 rounded-md" style="background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);" />
          <span class="font-extrabold">CazzTech</span>
        </div>
        <p class="text-sm text-text-secondary max-w-xs">
          {locale === 'cn'
            ? '为手术机器人构建感知与决策系统。'
            : 'Building perception and decision-making for surgical robots.'}
        </p>
      </div>

      <div>
        <div class="font-mono text-xs uppercase text-text-tertiary mb-3">{locale === 'cn' ? '导航' : 'Navigate'}</div>
        <ul class="space-y-2 text-sm">
          <li><a href={localizedPath(locale, '/solutions')} class="text-text-secondary hover:text-text-primary">{t(locale, 'nav.solutions')}</a></li>
          <li><a href={localizedPath(locale, '/products')} class="text-text-secondary hover:text-text-primary">{t(locale, 'nav.products')}</a></li>
          <li><a href={localizedPath(locale, '/research')} class="text-text-secondary hover:text-text-primary">{t(locale, 'nav.research')}</a></li>
          <li><a href={localizedPath(locale, '/about')} class="text-text-secondary hover:text-text-primary">{t(locale, 'nav.about')}</a></li>
        </ul>
      </div>

      <div>
        <div class="font-mono text-xs uppercase text-text-tertiary mb-3">{locale === 'cn' ? '联系' : 'Connect'}</div>
        <ul class="space-y-2 text-sm">
          <li><a href="https://github.com/YangCazz" target="_blank" rel="noopener" class="text-text-secondary hover:text-text-primary">GitHub ↗</a></li>
          <li><a href="https://yangcazz.github.io" target="_blank" rel="noopener" class="text-text-secondary hover:text-text-primary">Blog ↗</a></li>
          <li><a href="mailto:yangcazz@qq.com" class="text-text-secondary hover:text-text-primary">yangcazz@qq.com</a></li>
        </ul>
      </div>
    </div>

    <div class="mt-12 pt-6 border-t border-border-subtle flex flex-col md:flex-row justify-between gap-4 text-sm text-text-tertiary">
      <div>&copy; {new Date().getFullYear()} CazzTech · YangCazz</div>
      <div class="font-mono">{locale === 'cn' ? '为手术机器人构建' : 'Built for surgical robotics'}</div>
    </div>
  </div>
</footer>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/components/layout/Footer.astro
git commit -m "feat(layout): full Footer with i18n navigation"
```

---

## Phase 2 — Home + Solutions (target 1 day)

### Task 2.1: Home Hero composition

**Files:**
- Create: `src/components/home/Hero.astro`

- [ ] **Step 1: Write Hero.astro**

Create `src/components/home/Hero.astro`:
```astro
---
import WireframeOrbit from '../signature/WireframeOrbit.astro';
import GridBackground from '../signature/GridBackground.astro';
import Button from '../primitives/Button.astro';
import { t } from '../../i18n/ui';
import { localizedPath } from '../../i18n/utils';
import type { Locale } from '../../i18n/locales';

interface Props {
  locale: Locale;
}
const { locale } = Astro.props;
---
<section class="relative pt-32 pb-20 overflow-hidden">
  <GridBackground opacity={0.05} />
  <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(96,165,250,0.08) 0%, transparent 60%);" />

  <div class="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
    <div class="relative">
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-6">
        {t(locale, 'hero.eyebrow')}
      </div>
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight mb-6">
        <span class="block text-text-primary">{t(locale, 'hero.title1')}</span>
        <span class="block bg-clip-text text-transparent" style="background-image: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%);">
          {t(locale, 'hero.title2')}
        </span>
      </h1>
      <p class="text-base md:text-lg text-text-secondary leading-relaxed mb-10 max-w-lg">
        {t(locale, 'hero.subtitle')}
      </p>
      <div class="flex flex-wrap gap-4">
        <Button variant="primary" size="lg" href={localizedPath(locale, '/products')}>
          {t(locale, 'hero.cta.primary')}
        </Button>
        <Button variant="secondary" size="lg" href={localizedPath(locale, '/research')}>
          {t(locale, 'hero.cta.secondary')}
        </Button>
      </div>
    </div>

    <div class="relative hidden lg:flex items-center justify-center">
      <WireframeOrbit size={420} />
    </div>
  </div>
</section>
```

- [ ] **Step 2: Verify in browser**

Use this temp page or hold to Task 2.2.

- [ ] **Step 3: Commit**

```bash
git add src/components/home/Hero.astro
git commit -m "feat(home): add Hero composition (split layout + WireframeOrbit)"
```

---

### Task 2.2: Home full page

**Files:**
- Modify: `src/pages/[locale]/index.astro`

- [ ] **Step 1: Write home page**

Overwrite `src/pages/[locale]/index.astro`:
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import Hero from '../../components/home/Hero.astro';
import StatusBar from '../../components/signature/StatusBar.astro';
import SolutionTriad from '../../components/signature/SolutionTriad.astro';
import Section from '../../components/primitives/Section.astro';
import Container from '../../components/primitives/Container.astro';
import Card from '../../components/primitives/Card.astro';
import Badge from '../../components/primitives/Badge.astro';
import LinkArrow from '../../components/composites/LinkArrow.astro';
import { LOCALES, type Locale } from '../../i18n/locales';
import { t } from '../../i18n/ui';
import { localizedPath } from '../../i18n/utils';
import { getCollection } from 'astro:content';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };

const allProducts = await getCollection('products');
const products = allProducts
  .filter(p => p.id.startsWith(locale + '/'))
  .sort((a, b) => a.data.order - b.data.order);

const statusToneMap = {
  available: 'live',
  development: 'dev',
  planned: 'planned',
} as const;
---
<BaseLayout title={t(locale, 'nav.home')} locale={locale}>
  <Hero locale={locale} />

  <Container class="-mt-8 mb-24">
    <StatusBar locale={locale} />
  </Container>

  <Section bordered class="py-20">
    <Container>
      <div class="mb-12 text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-3">{t(locale, 'home.solutions.title')}</h2>
        <p class="text-text-secondary max-w-xl mx-auto">{t(locale, 'home.solutions.subtitle')}</p>
      </div>
      <SolutionTriad locale={locale} />
    </Container>
  </Section>

  <Section bordered class="py-20">
    <Container>
      <div class="mb-12 text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-3">{t(locale, 'home.products.title')}</h2>
        <p class="text-text-secondary max-w-xl mx-auto">{t(locale, 'home.products.subtitle')}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => {
          const slug = product.id.replace(locale + '/', '').replace(/\.mdx?$/, '');
          return (
            <Card accent={product.data.domain} href={localizedPath(locale, `/products/${slug}`)}>
              <div class="flex items-center justify-between mb-3">
                <Badge variant="category" tone={product.data.domain}>{t(locale, `category.${product.data.domain}`)}</Badge>
                <Badge variant="status" tone={statusToneMap[product.data.status]}>{t(locale, `status.${product.data.status}`)}</Badge>
              </div>
              <h3 class="text-lg font-bold mb-2">{product.data.title}</h3>
              <p class="text-sm text-text-secondary leading-relaxed">{product.data.tagline}</p>
            </Card>
          );
        })}
      </div>
    </Container>
  </Section>

  <Section tone="accent" bordered class="py-20">
    <Container size="md" class="text-center">
      <h2 class="text-2xl md:text-3xl font-extrabold mb-4">{t(locale, 'home.cta.title')}</h2>
      <p class="text-text-secondary mb-10 max-w-md mx-auto">{t(locale, 'home.cta.subtitle')}</p>
      <div class="flex flex-wrap gap-4 justify-center">
        <a href={localizedPath(locale, '/contact')} class="px-6 py-3 rounded-lg font-semibold text-white" style="background: linear-gradient(135deg, #60a5fa, #a78bfa);">
          {t(locale, 'home.cta.button1')}
        </a>
        <a href="https://github.com/YangCazz" target="_blank" rel="noopener" class="px-6 py-3 rounded-lg font-semibold border border-border-strong hover:border-brand-medical transition-colors">
          {t(locale, 'home.cta.button2')} ↗
        </a>
      </div>
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Commit (page won't render fully until products are migrated in Task 2.3)**

```bash
git add src/pages/[locale]/index.astro
git commit -m "feat(home): assemble Home page (Hero + StatusBar + Triad + Products + CTA)"
```

---

### Task 2.3: Migrate existing products to /cn/ + /en/ subfolders

**Files:**
- Create: `src/content/products/en/cazz-segmentator.md` (copy + add domain field)
- Create: `src/content/products/en/cazz-surgery.md`
- Create: `src/content/products/en/cazz-ai.md`
- Create: `src/content/products/en/cazz-kb.md`
- Create: `src/content/products/en/cazz-agent.md`
- Create: `src/content/products/en/cazz-patent.md`
- Create: `src/content/products/cn/cazz-segmentator.md`
- Create: `src/content/products/cn/cazz-surgery.md`
- Create: `src/content/products/cn/cazz-ai.md`
- Create: `src/content/products/cn/cazz-kb.md`
- Create: `src/content/products/cn/cazz-agent.md`
- Create: `src/content/products/cn/cazz-patent.md`

The 6 product Markdown files exist in the v1-snapshot tag. Recover their content from there:

- [ ] **Step 1: Recover original markdown into en/**

```bash
for product in cazz-segmentator cazz-surgery cazz-ai cazz-kb cazz-agent cazz-patent; do
  mkdir -p src/content/products/en
  git show v1-snapshot:src/content/products/$product.md > src/content/products/en/$product.md
done
ls src/content/products/en/
```
Expected: 6 .md files.

- [ ] **Step 2: Add `domain` field to each en/ file**

Map each product's category to domain:
- cazz-segmentator (Medical AI) → `domain: medical`
- cazz-surgery (Medical AI) → `domain: medical`
- cazz-ai (Platform) → `domain: platform`
- cazz-kb (Platform) → `domain: platform`
- cazz-agent (Platform) → `domain: platform`
- cazz-patent (Tools) → `domain: tools`

Use sed or manual edit to insert `domain: <value>` immediately after `category:` line in each file.

```bash
sed -i '/^category: Medical AI/a domain: medical' src/content/products/en/cazz-segmentator.md
sed -i '/^category: Medical AI/a domain: medical' src/content/products/en/cazz-surgery.md
sed -i '/^category: Platform/a domain: platform' src/content/products/en/cazz-ai.md
sed -i '/^category: Platform/a domain: platform' src/content/products/en/cazz-kb.md
sed -i '/^category: Platform/a domain: platform' src/content/products/en/cazz-agent.md
sed -i '/^category: Tools/a domain: tools' src/content/products/en/cazz-patent.md
```

- [ ] **Step 3: Create cn/ versions (translation stubs)**

Use the en/ content as base. For each, create cn/<slug>.md with translated frontmatter + Chinese body. Example for cazz-segmentator:

Create `src/content/products/cn/cazz-segmentator.md`:
```markdown
---
title: CazzSegmentator
tagline: 统一 CADS、TotalSegmentator 与 nnUNet 的多器官 CT 分割框架
category: Medical AI
domain: medical
status: available
github: https://github.com/YangCazz/CazzSegmentator
order: 1
techStack: ["PyTorch", "nnUNetv2", "MONAI", "NIfTI", "DICOM", "Python"]
---

CazzSegmentator 是面向腹部/胸部 CT 多器官分割的多模型编排框架。它将三个主流分割后端统一到一个 CLI 和 Python API。

## 核心特性

- **统一多模型调度**:一行命令,自动去重和依赖解析
- **智能 ROI 裁剪**:二级目标的推理体积缩小 5-30 倍
- **指纹缓存**:重新运行时跳过已完成模型
- **显存管理**:Predictor 生命周期管理,显存立即释放 — 12 GB 显卡可跑
- **结构特化后处理**:器官(最大连通域)、血管(邻近过滤)、肿瘤(包含关系)

## 支持目标

| 器官 | 结构 |
|------|------|
| 肺  | 左右肺、5 个肺叶、肺动静脉、结节 |
| 肾  | 左右肾、肾动静脉、肿瘤、囊肿 |
| 肝  | 肝实质、Couinaud 8 段、血管、肿瘤 |
| 胆囊 | 胆囊 |

所有输出均为空间对齐的 NIfTI 文件,可直接叠加在原始 CT 上。
```

Create `src/content/products/cn/cazz-surgery.md`:
```markdown
---
title: CazzSurgery
tagline: 内窥镜手术场景实时智能识别 — 器械、解剖结构、手术阶段
category: Medical AI
domain: medical
status: development
github: https://github.com/YangCazz/CazzSurgery
order: 2
techStack: ["PyTorch", "YOLO", "OpenCV", "ONNX", "Python"]
---

CazzSurgery 是面向腹腔镜与机器人手术的实时智能识别平台,识别手术器械、解剖结构和手术阶段。

## 主要能力

- **实时器械检测**: YOLO + 自定义训练集,识别 20+ 类常见手术器械
- **解剖结构分割**: 肝段、胆囊、血管的实时像素级识别
- **手术阶段识别**: 基于时序的阶段分类(切除、止血、缝合等)
- **多任务统一框架**: 单模型多输出,支持端侧部署

## 技术路线

1. **预处理**: 帧抓取 → 去畸变 → 标准化
2. **多任务模型**: 共享 backbone + 三头(detection / segmentation / classification)
3. **后处理**: 时序平滑、置信度门限、目标关联
4. **部署**: ONNX 导出,支持 TensorRT 加速
```

Create `src/content/products/cn/cazz-ai.md`:
```markdown
---
title: CazzAi
tagline: 本地优先的 AI 语音助手 — 流式管道、中断检测、混合知识检索
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzAi
order: 4
techStack: ["Python", "faster-whisper", "Silero VAD", "ChromaDB", "FastAPI", "WebSocket", "ESP32"]
---

CazzAi 是本地优先的 AI 语音助手,具备实时流式管道、中断检测、三层记忆和混合知识检索。设计上支持 ESP32 硬件集成,可作为独立语音终端。

## 流式管道

麦克风 → VAD (Silero) → ASR (faster-whisper) → LLM (token 流式) → TTS (edge-tts/ChatTTS) → 扬声器

所有阶段通过 asyncio.Queue 并发执行。中断检测在用户说话时打断当前播放。

## 主要特性

- **轮次状态机**: IDLE → WAKING → LISTENING → UNDERSTANDING → THINKING → SPEAKING
- **三层记忆**: L1(会话)→ L2(持久)→ L3(知识库)
- **混合知识检索**: 向量 + BM25 + Cross-Encoder 重排
- **多 LLM 支持**: DeepSeek / OpenAI / Qwen / Claude 统一客户端
- **硬件路线图**: ESP32-S3 适配 + 3D 外壳(Phase 2)
```

Create `src/content/products/cn/cazz-kb.md`:
```markdown
---
title: CazzKB
tagline: 私有知识库 — 混合检索 + 多模型路由 + 完整 Web UI
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzKB
order: 3
techStack: ["FastAPI", "React", "TypeScript", "ChromaDB", "Ollama"]
---

CazzKB 是一个私有知识库系统,提供文档摄取、混合检索和多模型路由的完整解决方案。

## 核心能力

- **多格式摄取**: PDF / Markdown / HTML / DOCX / 网页爬取
- **混合检索**: 向量相似度 + BM25 + 重排 (Cross-Encoder)
- **多模型路由**: 本地 Ollama + DeepSeek / OpenAI 云端,按任务智能选择
- **Web UI**: React + TypeScript 完整界面,支持会话/对比/导出
- **可观测**: 每次调用记录 token 用量、延迟、模型路由决策
```

Create `src/content/products/cn/cazz-agent.md`:
```markdown
---
title: CazzAgent
tagline: 可复用的多 Agent 编排框架 — Pipeline 与 Graph 双引擎、工具注册表、自我进化记忆
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzAgent
order: 5
techStack: ["Python", "OpenAI SDK", "Pydantic", "pytest"]
---

CazzAgent 是轻量级、可复用的多 Agent 编排库,把现有 CazzTech 项目中的模式抽象为统一框架。

## 架构

- **types.py** — Agent、Tool、Stage、AgentState、LLMConfig
- **registry.py** — ToolRegistry: 工具注册、发现、执行
- **llm.py** — LLMProvider、OpenAIProvider、MockProvider
- **runner.py** — 带 tool-calling 循环的 AgentRunner
- **memory.py** — SessionMemory + ReflectionLedger(文件持久化)
- **orchestrator.py** — Pipeline(顺序)+ Graph(DAG + 条件路由)

## 关键模式

| 模式 | 来源 | 实现 |
|------|------|------|
| 工具注册表 | CazzAi | ToolRegistry |
| 顺序 Pipeline | CodePatentSkill | Pipeline |
| 图状态机 | CazzTrading | Graph |
| 自我进化记忆 | CazzPatentSkills | ReflectionLedger |

零重型依赖。运行时仅依赖 pydantic 和 openai。
```

Create `src/content/products/cn/cazz-patent.md`:
```markdown
---
title: CazzPatent
tagline: AI 专利交底书 Agent — 7 阶段工作流,从想法到可提交文档
category: Tools
domain: tools
status: available
github: https://github.com/YangCazz/CazzPatent
order: 6
techStack: ["Python", "OpenAI SDK", "Pydantic", "Jinja2"]
---

CazzPatent 是 AI 专利交底书生成 Agent,通过 7 阶段工作流把一个粗略的技术想法转化为完整可提交的专利交底书。

## 7 阶段工作流

1. **需求澄清** — 与发明人对话,明确发明点
2. **现有技术调研** — 自动检索相关专利和论文
3. **技术方案梳理** — 提取核心创新点
4. **保护范围设计** — 起草独立权利要求和从属权利要求
5. **说明书生成** — 详细方案、附图说明、实施例
6. **审查应对** — 预判潜在驳回理由
7. **格式化输出** — Word / PDF / 提交模板

## 设计哲学

- **本地优先**: 敏感技术内容不上传第三方云
- **专利律师协作**: 不取代律师,提升律师 10x 效率
- **可审计**: 每个权利要求可追溯到对话或参考文献
```

- [ ] **Step 4: Remove old flat-structure files**

```bash
ls src/content/products/*.md 2>&1
rm -f src/content/products/*.md
```
Expected: top-level .md files (if any from migration) removed; subfolder content remains.

- [ ] **Step 5: Verify sync**

```bash
npx astro sync
```
Expected: no schema errors.

- [ ] **Step 6: Commit**

```bash
git add src/content/products/
git commit -m "feat(content): split products into en/ + cn/ with domain field"
```

---

### Task 2.4: Verify Home renders both locales

- [ ] **Step 1: Run dev server**

```bash
npm run dev
```

- [ ] **Step 2: Visit /cn/ and /en/**

In browser:
- `http://localhost:4321/cn/` — Hero shows 中文 title, products show Chinese metadata
- `http://localhost:4321/en/` — Hero shows English title, products show English metadata
- LangSwitcher swaps correctly

- [ ] **Step 3: Stop dev server, commit (no changes needed if pass)**

If any tweaks needed, fix and commit; otherwise:

```bash
git status
# Expected: clean
```

---

### Task 2.5: Create first Solution scene markdown

**Files:**
- Create: `src/content/solutions/cn/abdominal-ct-analysis.md`
- Create: `src/content/solutions/en/abdominal-ct-analysis.md`

- [ ] **Step 1: Write Chinese scene**

Create `src/content/solutions/cn/abdominal-ct-analysis.md`:
```markdown
---
title: 腹部 CT 多器官 AI 分析
tagline: 一套统一框架,覆盖肝肺肾胆等 50+ 解剖结构的精准分割
audience: [hospital, investor]
products: [cazz-segmentator, cazz-phantom]
problem: 放射科多模型部署难、显存占用大、流程不可控
metrics:
  - { label: '分割 Dice', value: '99.2%' }
  - { label: '推理速度', value: '< 30s/case' }
  - { label: '支持器官', value: '50+' }
heroImage: /scenes/abdominal-ct.svg
order: 1
---

## 临床痛点

放射科要在一次 CT 影像上跑 5-10 个不同模型(肝、肺、肾、血管...),每个模型独立部署,GPU 显存频繁切换,流程不可控。结果是:

- 一次完整分析耗时 10+ 分钟
- 12GB 消费级 GPU 跑不完整套流程
- 不同模型输出格式不一致,后处理混乱

## 我们的方案

**CazzSegmentator** 统一编排 nnUNet / MONAI / TotalSegmentator 三大主流框架,提供:

- 单一 CLI/API 入口,一行命令完成多模型推理
- 智能 ROI 裁剪,二级目标推理体积缩小 5-30 倍
- 指纹缓存,重跑跳过已完成模型
- 显存生命周期管理,12GB 卡可跑完整流程

## 技术架构

```
DICOM 输入
    ↓
预处理 (重采样、HU 标准化)
    ↓
ROI 裁剪 (基于主器官定位)
    ↓
多模型调度 (依赖图 + 指纹缓存)
    ↓
后处理 (连通域、邻近过滤、包含关系)
    ↓
NIfTI 输出 (空间对齐,可直接叠加)
```

## 关键指标

| 指标 | 数值 |
|------|------|
| 分割 Dice | 99.2%(肝) / 98.5%(肾) |
| 推理速度 | < 30 秒/case(12GB GPU) |
| 显存峰值 | 11GB |
| 支持解剖结构 | 50+ |

## 适用场景

- 三甲医院放射科多模型部署
- 医工合作项目原型快速搭建
- 研究团队批量 case 分析
- 与 **CazzPhantom** 串联生成 3D 打印体模

[查看 CazzSegmentator →](/cn/products/cazz-segmentator)
```

- [ ] **Step 2: Write English version**

Create `src/content/solutions/en/abdominal-ct-analysis.md`:
```markdown
---
title: Abdominal CT Multi-Organ AI Analysis
tagline: A unified framework covering 50+ anatomical structures across liver, lung, kidney, and gallbladder
audience: [hospital, investor]
products: [cazz-segmentator, cazz-phantom]
problem: Radiology departments struggle with multi-model deployment, VRAM pressure, and uncontrolled workflows
metrics:
  - { label: 'Segmentation Dice', value: '99.2%' }
  - { label: 'Inference Speed', value: '< 30s/case' }
  - { label: 'Organs Supported', value: '50+' }
heroImage: /scenes/abdominal-ct.svg
order: 1
---

## Clinical Pain Points

Radiology departments run 5-10 different models on a single CT scan (liver, lung, kidney, vasculature...). Each is deployed separately, GPU memory thrashes, the workflow is opaque. Result:

- One full analysis takes 10+ minutes
- 12GB consumer GPUs can't run the full pipeline
- Inconsistent output formats across models break post-processing

## Our Solution

**CazzSegmentator** unifies nnUNet / MONAI / TotalSegmentator under one orchestration layer:

- Single CLI/API entry — one command, multi-model inference
- Smart ROI cropping reduces secondary-target inference volume 5-30×
- Fingerprint caching skips completed models on re-runs
- Predictor lifecycle management releases VRAM immediately — runs on 12GB cards

## Architecture

```
DICOM input
    ↓
Preprocess (resample, HU normalize)
    ↓
ROI crop (based on primary organ localization)
    ↓
Multi-model scheduling (dependency graph + fingerprint cache)
    ↓
Post-process (connected components, proximity filter, containment)
    ↓
NIfTI output (spatially aligned, overlay-ready)
```

## Key Metrics

| Metric | Value |
|--------|-------|
| Segmentation Dice | 99.2% (liver) / 98.5% (kidney) |
| Inference speed | < 30 sec/case (12GB GPU) |
| VRAM peak | 11GB |
| Anatomical structures | 50+ |

## Applicable Scenarios

- Tertiary hospital radiology — multi-model deployment
- Med-tech collaboration projects — rapid prototyping
- Research teams — batch case analysis
- Paired with **CazzPhantom** for 3D-printed anatomical models

[View CazzSegmentator →](/en/products/cazz-segmentator)
```

- [ ] **Step 3: Verify schema**

```bash
npx astro sync
```
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/content/solutions/
git commit -m "feat(content): add first Solution scene (abdominal CT analysis)"
```

---

### Task 2.6: Solutions index page

**Files:**
- Create: `src/pages/[locale]/solutions/index.astro`

- [ ] **Step 1: Write Solutions list page**

Create `src/pages/[locale]/solutions/index.astro`:
```astro
---
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Section from '../../../components/primitives/Section.astro';
import Container from '../../../components/primitives/Container.astro';
import Card from '../../../components/primitives/Card.astro';
import LinkArrow from '../../../components/composites/LinkArrow.astro';
import { LOCALES, type Locale } from '../../../i18n/locales';
import { t } from '../../../i18n/ui';
import { localizedPath } from '../../../i18n/utils';
import { getCollection } from 'astro:content';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };

const all = await getCollection('solutions');
const scenes = all
  .filter(s => s.id.startsWith(locale + '/'))
  .sort((a, b) => a.data.order - b.data.order);
---
<BaseLayout title={t(locale, 'nav.solutions')} locale={locale}>
  <Section class="pt-28 pb-12">
    <Container>
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
        {locale === 'cn' ? '— 临床场景驱动 —' : '— CLINICAL SCENARIOS —'}
      </div>
      <h1 class="text-4xl md:text-5xl font-extrabold mb-4">{t(locale, 'nav.solutions')}</h1>
      <p class="text-lg text-text-secondary max-w-2xl">
        {locale === 'cn'
          ? '面向医院、研究机构和合作伙伴 — 按临床场景组织的解决方案。'
          : 'For hospitals, research institutions, and partners — solutions organized by clinical scenario.'}
      </p>
    </Container>
  </Section>

  <Section class="pb-24">
    <Container>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {scenes.map(scene => {
          const slug = scene.id.replace(locale + '/', '').replace(/\.mdx?$/, '');
          return (
            <Card accent="medical" href={localizedPath(locale, `/solutions/${slug}`)}>
              <h3 class="text-xl md:text-2xl font-bold mb-3">{scene.data.title}</h3>
              <p class="text-text-secondary leading-relaxed mb-6">{scene.data.tagline}</p>

              {scene.data.metrics.length > 0 && (
                <div class="grid grid-cols-3 gap-3 mb-6 pt-4 border-t border-border-subtle">
                  {scene.data.metrics.slice(0, 3).map(m => (
                    <div>
                      <div class="font-mono text-xs uppercase text-text-tertiary mb-1">{m.label}</div>
                      <div class="font-mono text-base font-bold text-brand-medical">{m.value}</div>
                    </div>
                  ))}
                </div>
              )}

              <LinkArrow href={localizedPath(locale, `/solutions/${slug}`)}>{t(locale, 'common.viewMore')}</LinkArrow>
            </Card>
          );
        })}
      </div>
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/pages/[locale]/solutions/index.astro
git commit -m "feat(pages): add Solutions list page"
```

---

### Task 2.7: Solution detail page

**Files:**
- Create: `src/pages/[locale]/solutions/[slug].astro`

- [ ] **Step 1: Write Solution detail**

Create `src/pages/[locale]/solutions/[slug].astro`:
```astro
---
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Section from '../../../components/primitives/Section.astro';
import Container from '../../../components/primitives/Container.astro';
import Stat from '../../../components/composites/Stat.astro';
import Badge from '../../../components/primitives/Badge.astro';
import { LOCALES, type Locale } from '../../../i18n/locales';
import { t } from '../../../i18n/ui';
import { localizedPath } from '../../../i18n/utils';
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const all = await getCollection('solutions');
  return all.map(entry => {
    const [locale, slug] = entry.id.split('/');
    return { params: { locale, slug: slug.replace(/\.mdx?$/, '') }, props: { entry } };
  });
}

const { entry } = Astro.props;
const { locale } = Astro.params as { locale: Locale };
const { Content } = await entry.render();
---
<BaseLayout title={entry.data.title} locale={locale} description={entry.data.tagline}>
  <Section class="pt-28 pb-12">
    <Container size="md">
      <a href={localizedPath(locale, '/solutions')} class="text-sm text-text-tertiary hover:text-text-primary">
        {t(locale, 'common.backToList')}
      </a>
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mt-6 mb-4">
        {locale === 'cn' ? '解决方案' : 'Solution'}
      </div>
      <h1 class="text-3xl md:text-4xl font-extrabold mb-4">{entry.data.title}</h1>
      <p class="text-lg text-text-secondary mb-8">{entry.data.tagline}</p>

      {entry.data.metrics.length > 0 && (
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
          {entry.data.metrics.map(m => (
            <Stat label={m.label} value={m.value} tone="medical" />
          ))}
        </div>
      )}

      <div class="flex flex-wrap gap-2 mb-12">
        {entry.data.products.map(p => (
          <a href={localizedPath(locale, `/products/${p}`)}>
            <Badge variant="category" tone="medical">{p}</Badge>
          </a>
        ))}
      </div>
    </Container>
  </Section>

  <Section bordered class="py-16">
    <Container size="md">
      <article class="prose prose-invert prose-headings:font-bold prose-headings:text-text-primary prose-p:text-text-secondary prose-p:leading-relaxed prose-strong:text-text-primary prose-code:text-brand-medical prose-code:bg-bg-elevate prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-bg-elevate prose-pre:border prose-pre:border-border-subtle prose-th:bg-bg-elevate prose-th:px-3 prose-th:py-2 prose-th:text-text-primary prose-td:px-3 prose-td:py-2 prose-td:text-text-secondary prose-li:text-text-secondary max-w-none">
        <Content />
      </article>
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify**

```bash
npm run dev
```
Visit `http://localhost:4321/cn/solutions/abdominal-ct-analysis`. Confirm renders.

- [ ] **Step 3: Commit**

```bash
git add src/pages/[locale]/solutions/[slug].astro
git commit -m "feat(pages): add Solution detail page"
```

---

## Phase 3 — Other Pages + 3 More Scenes (target 1 day)

### Task 3.1: 3 more Solution scenes (cn + en)

**Files:**
- Create: `src/content/solutions/cn/endoscopic-recognition.md`
- Create: `src/content/solutions/en/endoscopic-recognition.md`
- Create: `src/content/solutions/cn/hospital-ai-assistant.md`
- Create: `src/content/solutions/en/hospital-ai-assistant.md`
- Create: `src/content/solutions/cn/patent-automation.md`
- Create: `src/content/solutions/en/patent-automation.md`

- [ ] **Step 1: Write endoscopic-recognition (cn)**

Create `src/content/solutions/cn/endoscopic-recognition.md`:
```markdown
---
title: 内窥镜手术实时识别
tagline: 器械、解剖结构、手术阶段的统一识别框架
audience: [hospital, partner]
products: [cazz-surgery]
problem: 内窥镜手术视频缺乏自动化分析,术中决策依赖经验
metrics:
  - { label: '识别 FPS', value: '30+' }
  - { label: '器械类别', value: '20+' }
  - { label: '阶段识别', value: '95%+ 准确' }
order: 2
---

## 临床痛点

腹腔镜与机器人手术产生大量视频数据,但缺乏自动化分析。术中决策依赖术者经验,术后复盘耗时。

## 我们的方案

**CazzSurgery** 提供统一的多任务识别框架:

- **器械检测**: YOLO + 自定义训练集,识别 20+ 类手术器械
- **解剖结构分割**: 像素级实时识别(肝段、胆囊、血管)
- **手术阶段识别**: 基于时序的阶段分类
- **端侧部署**: ONNX + TensorRT 加速,30+ FPS

## 适用场景

- 手术机器人厂商集成
- 外科科室教学回放
- 术中辅助决策原型
- 手术质量分析
```

- [ ] **Step 2: Write endoscopic-recognition (en)**

Create `src/content/solutions/en/endoscopic-recognition.md`:
```markdown
---
title: Endoscopic Surgery Real-time Recognition
tagline: Unified framework for instrument, anatomy, and phase recognition
audience: [hospital, partner]
products: [cazz-surgery]
problem: Endoscopic surgical video lacks automated analysis; decisions rely on operator experience
metrics:
  - { label: 'Recognition FPS', value: '30+' }
  - { label: 'Instrument Classes', value: '20+' }
  - { label: 'Phase Accuracy', value: '95%+' }
order: 2
---

## Clinical Pain Points

Laparoscopic and robotic surgery generate enormous video data, yet automated analysis is missing. Intraoperative decisions rely on operator experience; post-op review is slow.

## Our Solution

**CazzSurgery** provides a unified multi-task recognition framework:

- **Instrument detection**: YOLO + custom training set, 20+ surgical instrument classes
- **Anatomical segmentation**: Real-time pixel-level recognition (liver segments, gallbladder, vasculature)
- **Phase recognition**: Time-series-based phase classification
- **Edge deployment**: ONNX + TensorRT, 30+ FPS

## Applicable Scenarios

- Surgical robot vendor integration
- Surgical department teaching playback
- Intraoperative assistance prototypes
- Surgical quality analysis
```

- [ ] **Step 3: Write hospital-ai-assistant (cn + en)**

Create `src/content/solutions/cn/hospital-ai-assistant.md`:
```markdown
---
title: 医院私域 AI 助手
tagline: 本地部署的医疗知识库 + 语音交互,数据不出院内
audience: [hospital, investor]
products: [cazz-kb, cazz-ai]
problem: 医院数据敏感,无法使用公有云 LLM;但又需要 AI 提升效率
metrics:
  - { label: '部署方式', value: '本地 Ollama' }
  - { label: '检索召回', value: '95%+' }
  - { label: '响应延迟', value: '< 2s' }
order: 3
---

## 临床痛点

医院的病历、影像报告、临床指南是高度敏感数据,不能上传公有云。但医生需要 AI 帮助快速检索、总结、回答临床问题。

## 我们的方案

**CazzKB + CazzAi** 组合提供完整的私域 AI 方案:

- **本地 LLM**: Ollama 部署 Qwen / DeepSeek,数据不出院内
- **混合检索**: 向量 + BM25 + 重排,覆盖院内文献和指南
- **语音交互**: Whisper ASR + edge-tts,接近自然对话
- **完整 Web UI**: 医生用户友好,无需技术训练

## 适用场景

- 医院信息科 / 临床 AI 实验室
- 临床指南问答系统
- 病历摘要生成
- 多学科会诊辅助
```

Create `src/content/solutions/en/hospital-ai-assistant.md`:
```markdown
---
title: Hospital Private AI Assistant
tagline: Locally-deployed medical KB + voice interaction, data never leaves the hospital
audience: [hospital, investor]
products: [cazz-kb, cazz-ai]
problem: Hospital data is sensitive — cloud LLMs are off-limits, yet AI productivity gains are needed
metrics:
  - { label: 'Deployment', value: 'Local Ollama' }
  - { label: 'Retrieval Recall', value: '95%+' }
  - { label: 'Response Latency', value: '< 2s' }
order: 3
---

## Clinical Pain Points

Hospital medical records, imaging reports, and clinical guidelines are highly sensitive — public cloud LLMs are off-limits. Yet doctors need AI to retrieve, summarize, and answer clinical questions efficiently.

## Our Solution

**CazzKB + CazzAi** delivers a complete on-premise AI stack:

- **Local LLM**: Ollama-hosted Qwen / DeepSeek, data never leaves the hospital
- **Hybrid retrieval**: vector + BM25 + reranker, covering internal literature and guidelines
- **Voice interaction**: Whisper ASR + edge-tts, near-natural conversation
- **Complete Web UI**: doctor-friendly, no technical training required

## Applicable Scenarios

- Hospital IT / clinical AI labs
- Clinical guideline Q&A
- Medical record summarization
- Multi-disciplinary consultation assistance
```

- [ ] **Step 4: Write patent-automation (cn + en)**

Create `src/content/solutions/cn/patent-automation.md`:
```markdown
---
title: AI 专利与文档自动化
tagline: 从想法到可提交专利交底书 — 7 阶段全流程 AI Agent
audience: [partner, hospital]
products: [cazz-patent]
problem: 科室技术成果转化慢,专利申请繁琐且依赖外部代理
metrics:
  - { label: '工作流阶段', value: '7' }
  - { label: '初稿生成', value: '< 30 分钟' }
  - { label: '本地优先', value: '是' }
order: 4
---

## 痛点

医院科室和医工部门有大量技术成果,但专利申请流程繁琐:与代理人来回沟通、术语转译、权利要求设计。一份专利交底书往往需要 1-2 周。

## 我们的方案

**CazzPatent** 是 7 阶段工作流 AI Agent:

1. 需求澄清(发明人对话)
2. 现有技术调研
3. 技术方案梳理
4. 保护范围设计
5. 说明书生成
6. 审查应对
7. 格式化输出

**本地优先**: 敏感技术内容不上传第三方云,合规友好。

## 适用场景

- 医院技术转化办公室
- 医工部门 / 临床创新中心
- 个人发明人
- 科研团队成果转化
```

Create `src/content/solutions/en/patent-automation.md`:
```markdown
---
title: AI Patent & Document Automation
tagline: From idea to submission-ready patent disclosure — 7-stage AI Agent workflow
audience: [partner, hospital]
products: [cazz-patent]
problem: Departmental innovations are slow to commercialize; patent filing is tedious and agency-dependent
metrics:
  - { label: 'Workflow Stages', value: '7' }
  - { label: 'First Draft', value: '< 30 min' }
  - { label: 'Local-first', value: 'Yes' }
order: 4
---

## Pain Points

Hospital departments produce many technical innovations, but patent filing is laborious: back-and-forth with patent agents, terminology translation, claim drafting. A single disclosure often takes 1-2 weeks.

## Our Solution

**CazzPatent** is a 7-stage workflow AI Agent:

1. Requirement clarification (inventor dialogue)
2. Prior art search
3. Technical solution organization
4. Claim scope design
5. Specification generation
6. Office action response
7. Formatted output

**Local-first**: sensitive technical content never goes to third-party cloud. Compliance-friendly.

## Applicable Scenarios

- Hospital tech transfer offices
- Med-tech departments / clinical innovation centers
- Individual inventors
- Research team commercialization
```

- [ ] **Step 5: Verify build + commit**

```bash
npx astro sync
git add src/content/solutions/
git commit -m "feat(content): add 3 more Solution scenes (endoscopic, hospital AI, patent)"
```

---

### Task 3.2: Products list page with category tabs

**Files:**
- Create: `src/pages/[locale]/products/index.astro`

- [ ] **Step 1: Write Products list page**

Create `src/pages/[locale]/products/index.astro`:
```astro
---
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Section from '../../../components/primitives/Section.astro';
import Container from '../../../components/primitives/Container.astro';
import Card from '../../../components/primitives/Card.astro';
import Badge from '../../../components/primitives/Badge.astro';
import { LOCALES, type Locale } from '../../../i18n/locales';
import { t } from '../../../i18n/ui';
import { localizedPath } from '../../../i18n/utils';
import { getCollection } from 'astro:content';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };

const all = await getCollection('products');
const products = all
  .filter(p => p.id.startsWith(locale + '/'))
  .sort((a, b) => a.data.order - b.data.order);

const statusToneMap = {
  available: 'live' as const,
  development: 'dev' as const,
  planned: 'planned' as const,
};

const domains: Array<'medical' | 'platform' | 'tools'> = ['medical', 'platform', 'tools'];
---
<BaseLayout title={t(locale, 'nav.products')} locale={locale}>
  <Section class="pt-28 pb-12">
    <Container>
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
        {locale === 'cn' ? '— 开源项目 —' : '— OPEN SOURCE PROJECTS —'}
      </div>
      <h1 class="text-4xl md:text-5xl font-extrabold mb-4">{t(locale, 'nav.products')}</h1>
      <p class="text-lg text-text-secondary max-w-2xl">
        {locale === 'cn'
          ? '9 个开源项目,横跨医疗 AI、平台基础设施和开发者工具。'
          : '9 open-source projects spanning medical AI, platform infrastructure, and developer tools.'}
      </p>
    </Container>
  </Section>

  <Section class="pb-24">
    <Container>
      {domains.map(domain => {
        const group = products.filter(p => p.data.domain === domain);
        if (group.length === 0) return null;
        return (
          <div class="mb-16">
            <div class="flex items-center gap-3 mb-6">
              <span class="w-1.5 h-6 rounded-full" style={`background: var(--brand-${domain})`} />
              <h2 class="text-2xl font-bold">{t(locale, `category.${domain}`)}</h2>
              <span class="font-mono text-sm text-text-tertiary">({group.length})</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.map(product => {
                const slug = product.id.replace(locale + '/', '').replace(/\.mdx?$/, '');
                return (
                  <Card accent={product.data.domain} href={localizedPath(locale, `/products/${slug}`)}>
                    <div class="flex items-center justify-between mb-3">
                      <span class="font-mono text-xs text-text-tertiary">#{product.data.order}</span>
                      <Badge variant="status" tone={statusToneMap[product.data.status]}>
                        {t(locale, `status.${product.data.status}`)}
                      </Badge>
                    </div>
                    <h3 class="text-lg font-bold mb-2">{product.data.title}</h3>
                    <p class="text-sm text-text-secondary leading-relaxed mb-4">{product.data.tagline}</p>
                    <div class="flex flex-wrap gap-1.5">
                      {product.data.techStack.slice(0, 4).map(tech => (
                        <span class="font-mono text-xs text-text-tertiary">{tech}</span>
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/pages/[locale]/products/index.astro
git commit -m "feat(pages): add Products list grouped by domain"
```

---

### Task 3.3: Product detail page

**Files:**
- Create: `src/pages/[locale]/products/[slug].astro`

- [ ] **Step 1: Write product detail**

Create `src/pages/[locale]/products/[slug].astro`:
```astro
---
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Section from '../../../components/primitives/Section.astro';
import Container from '../../../components/primitives/Container.astro';
import Badge from '../../../components/primitives/Badge.astro';
import { LOCALES, type Locale } from '../../../i18n/locales';
import { t } from '../../../i18n/ui';
import { localizedPath } from '../../../i18n/utils';
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const all = await getCollection('products');
  return all.map(entry => {
    const [locale, slug] = entry.id.split('/');
    return { params: { locale, slug: slug.replace(/\.mdx?$/, '') }, props: { entry } };
  });
}

const { entry } = Astro.props;
const { locale } = Astro.params as { locale: Locale };
const { Content } = await entry.render();

const statusToneMap = {
  available: 'live' as const,
  development: 'dev' as const,
  planned: 'planned' as const,
};
---
<BaseLayout title={entry.data.title} locale={locale} description={entry.data.tagline}>
  <Section class="pt-28 pb-12">
    <Container size="md">
      <a href={localizedPath(locale, '/products')} class="text-sm text-text-tertiary hover:text-text-primary">
        {t(locale, 'common.backToList')}
      </a>
      <div class="flex items-center gap-3 mt-6 mb-4">
        <Badge variant="category" tone={entry.data.domain}>{t(locale, `category.${entry.data.domain}`)}</Badge>
        <Badge variant="status" tone={statusToneMap[entry.data.status]}>{t(locale, `status.${entry.data.status}`)}</Badge>
      </div>
      <h1 class="text-3xl md:text-4xl font-extrabold mb-4">{entry.data.title}</h1>
      <p class="text-lg text-text-secondary mb-8">{entry.data.tagline}</p>

      <div class="flex flex-wrap items-center gap-4 mb-8">
        <a href={entry.data.github} target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-elevate border border-border-subtle hover:border-brand-medical text-sm transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
          {t(locale, 'common.viewOnGithub')}
        </a>
      </div>

      <div class="flex flex-wrap gap-2 mb-12">
        {entry.data.techStack.map(tech => (
          <Badge variant="tech">{tech}</Badge>
        ))}
      </div>
    </Container>
  </Section>

  <Section bordered class="py-16">
    <Container size="md">
      <article class="prose prose-invert prose-headings:font-bold prose-headings:text-text-primary prose-p:text-text-secondary prose-p:leading-relaxed prose-strong:text-text-primary prose-code:text-brand-medical prose-code:bg-bg-elevate prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-bg-elevate prose-pre:border prose-pre:border-border-subtle prose-th:bg-bg-elevate prose-th:px-3 prose-th:py-2 prose-th:text-text-primary prose-td:px-3 prose-td:py-2 prose-td:text-text-secondary prose-li:text-text-secondary max-w-none">
        <Content />
      </article>
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify**

```bash
npm run dev
```
Visit `http://localhost:4321/cn/products/cazz-segmentator`. Confirm renders.

- [ ] **Step 3: Commit**

```bash
git add src/pages/[locale]/products/[slug].astro
git commit -m "feat(pages): add Product detail page"
```

---

### Task 3.4: Research page

**Files:**
- Create: `src/pages/[locale]/research.astro`

- [ ] **Step 1: Write Research page**

Create `src/pages/[locale]/research.astro`:
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import Section from '../../components/primitives/Section.astro';
import Container from '../../components/primitives/Container.astro';
import Card from '../../components/primitives/Card.astro';
import Quote from '../../components/signature/Quote.astro';
import LinkArrow from '../../components/composites/LinkArrow.astro';
import { LOCALES, type Locale } from '../../i18n/locales';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };

const principles = locale === 'cn' ? [
  { title: '本地优先', desc: '在你的机器上运行,不在别人的云上。' },
  { title: '模块化、可组合', desc: '策展 → 内化 → 模块化 → 进化。每个能力都是可复用模块。' },
  { title: '开源即承诺', desc: '不只是发布代码,而是建立围绕共享基础设施的社区。' },
  { title: '深度垂直 × 广度横向', desc: '医学影像和手术机器人的深度专业 + 横向可复用的 AI 平台。' },
] : [
  { title: 'Local-first', desc: 'AI that works on your machine, not someone else\'s cloud.' },
  { title: 'Modular, Composable', desc: 'Curate → Learn → Modularize → Evolve. Every capability is a reusable module.' },
  { title: 'Open-source as Commitment', desc: 'Not just publishing code, but building a community around shared infrastructure.' },
  { title: 'Deep Vertical × Broad Horizontal', desc: 'Deep medical imaging + surgical robotics expertise, powered by a broad reusable AI platform.' },
];

const loopSteps = locale === 'cn' ? [
  { label: 'Curate', desc: '从 GitHub 发现 SOTA 项目,clone 到 curated/' },
  { label: 'Learn', desc: '读源码、跑 demo、写笔记到 knowledge/learning-notes/' },
  { label: 'Modularize', desc: '抽取核心逻辑,注册到 knowledge/module-registry/' },
  { label: 'Evolve', desc: '替换模块,保持接口稳定' },
] : [
  { label: 'Curate', desc: 'Discover SOTA projects on GitHub, clone to curated/' },
  { label: 'Learn', desc: 'Read source, run demo, write notes to knowledge/learning-notes/' },
  { label: 'Modularize', desc: 'Extract core logic, register in knowledge/module-registry/' },
  { label: 'Evolve', desc: 'Replace modules as better approaches emerge, keep interfaces stable' },
];
---
<BaseLayout title={locale === 'cn' ? '研究' : 'Research'} locale={locale}>
  <Section class="pt-28 pb-12">
    <Container size="md">
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
        {locale === 'cn' ? '— 方法与哲学 —' : '— METHOD & PHILOSOPHY —'}
      </div>
      <h1 class="text-4xl md:text-5xl font-extrabold mb-4">
        {locale === 'cn' ? '我们如何工作' : 'How We Work'}
      </h1>
      <p class="text-lg text-text-secondary">
        {locale === 'cn'
          ? '一套可复用的方法论,把外部前沿转化为内部能力。'
          : 'A reusable methodology that turns external frontiers into internal capabilities.'}
      </p>
    </Container>
  </Section>

  <Section bordered class="py-20">
    <Container size="md">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">Meta-Loop</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loopSteps.map((step, i) => (
          <Card accent="medical">
            <div class="flex items-baseline gap-3 mb-2">
              <span class="font-mono text-xs text-text-tertiary">0{i + 1}</span>
              <span class="font-bold text-brand-medical">{step.label}</span>
            </div>
            <p class="text-sm text-text-secondary">{step.desc}</p>
          </Card>
        ))}
      </div>
    </Container>
  </Section>

  <Section bordered class="py-20">
    <Container size="md">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">{locale === 'cn' ? '核心原则' : 'Core Principles'}</h2>
      <ul class="space-y-6">
        {principles.map((p, i) => (
          <li class="border-l-2 border-border-glow pl-6">
            <div class="font-mono text-xs uppercase tracking-wider text-text-tertiary mb-1">0{i + 1}</div>
            <div class="font-bold text-text-primary mb-1">{p.title}</div>
            <p class="text-text-secondary">{p.desc}</p>
          </li>
        ))}
      </ul>
    </Container>
  </Section>

  <Section bordered class="py-20">
    <Container size="md">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">{locale === 'cn' ? '博客' : 'Blog'}</h2>
      <p class="text-text-secondary mb-6">
        {locale === 'cn'
          ? '深度文章发布在个人博客,讲技术决策、学习笔记、内化过程。'
          : 'Long-form articles on the personal blog — technical decisions, learning notes, internalization process.'}
      </p>
      <LinkArrow href="https://yangcazz.github.io" external>yangcazz.github.io</LinkArrow>
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/pages/[locale]/research.astro
git commit -m "feat(pages): add Research page with Meta-Loop + principles + blog link"
```

---

### Task 3.5: About page

**Files:**
- Create: `src/pages/[locale]/about.astro`

- [ ] **Step 1: Write About page**

Create `src/pages/[locale]/about.astro`:
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import Section from '../../components/primitives/Section.astro';
import Container from '../../components/primitives/Container.astro';
import Card from '../../components/primitives/Card.astro';
import Quote from '../../components/signature/Quote.astro';
import Timeline from '../../components/composites/Timeline.astro';
import { LOCALES, type Locale } from '../../i18n/locales';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };

const timeline = locale === 'cn' ? [
  { date: '2024 Q1', title: 'CazzSegmentator 开源', description: 'CT 多器官分割的统一编排框架' },
  { date: '2024 Q3', title: 'CazzPhantom 发布', description: '从 CT 到 3D 打印体模的完整管线' },
  { date: '2024 Q4', title: 'CazzKB / CazzAi 上线', description: '私有知识库 + 本地语音助手' },
  { date: '2025 Q1', title: 'CazzAgent 框架', description: 'Pipeline + Graph 多 Agent 编排' },
  { date: '2025 Q3', title: 'CazzSurgery 进入开发', description: '内窥镜手术实时识别' },
  { date: '2026 Q2', title: 'cazztech.com 上线', description: '官网与公司化的第一步' },
] : [
  { date: '2024 Q1', title: 'CazzSegmentator open-sourced', description: 'Unified orchestration framework for CT segmentation' },
  { date: '2024 Q3', title: 'CazzPhantom released', description: 'Full pipeline from CT to 3D-printable phantom' },
  { date: '2024 Q4', title: 'CazzKB / CazzAi launched', description: 'Private knowledge base + local voice assistant' },
  { date: '2025 Q1', title: 'CazzAgent framework', description: 'Pipeline + Graph multi-agent orchestration' },
  { date: '2025 Q3', title: 'CazzSurgery in development', description: 'Endoscopic surgery real-time recognition' },
  { date: '2026 Q2', title: 'cazztech.com launched', description: 'Website + first step toward incorporation' },
];
---
<BaseLayout title={locale === 'cn' ? '关于' : 'About'} locale={locale}>
  <Section class="pt-28 pb-12">
    <Container size="md">
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
        {locale === 'cn' ? '— 关于 CazzTech —' : '— ABOUT CAZZTECH —'}
      </div>
      <h1 class="text-4xl md:text-5xl font-extrabold mb-6">
        {locale === 'cn'
          ? '为新一代手术机器人构建智能感知系统'
          : 'Building intelligent perception for the next generation of surgical robots'}
      </h1>
      <p class="text-lg text-text-secondary leading-relaxed mb-8">
        {locale === 'cn'
          ? '我们相信手术的未来在计算机视觉、深度学习与机器人技术的交叉点。我们的使命是让手术智能可及 — 从术前规划到术中导航,从医学影像分割到实时器械识别。'
          : 'We believe the future of surgery lies at the intersection of computer vision, deep learning, and robotics. Our mission is to make surgical intelligence accessible — from preoperative planning to intraoperative guidance.'}
      </p>
      <Quote source="YangCazz" role={locale === 'cn' ? '创始人' : 'Founder'}>
        {locale === 'cn'
          ? '我们的每一个产品在内核上都是开源的。透明度加速医疗技术领域的创新 — 在安全与可靠性至上的领域,这是必要的。'
          : 'Every product we build is open-source at its core. We believe transparency accelerates innovation in medical technology, where safety and reliability are paramount.'}
      </Quote>
    </Container>
  </Section>

  <Section bordered class="py-20">
    <Container size="md">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">{locale === 'cn' ? '创始人' : 'Founder'}</h2>
      <Card accent="medical">
        <h3 class="text-xl font-bold mb-2">YangCazz · 杨钱俊</h3>
        <p class="font-mono text-sm text-text-tertiary mb-6">
          {locale === 'cn' ? '医疗手术机器人算法工程师' : 'Medical Surgical Robotics Algorithm Engineer'}
        </p>
        <p class="text-text-secondary leading-relaxed mb-6">
          {locale === 'cn'
            ? '研究方向:医学影像分析的图神经网络、手术场景理解、3D 医学数据上的自监督学习、面向手术工作流的视觉-语言模型。'
            : 'Research: graph neural networks for medical image analysis, surgical scene understanding, self-supervised learning on 3D medical data, vision-language models for surgical workflows.'}
        </p>
        <div class="flex flex-wrap gap-4 text-sm">
          <a href="https://yangcazz.github.io" target="_blank" rel="noopener" class="text-brand-medical hover:underline">Blog ↗</a>
          <a href="https://github.com/YangCazz" target="_blank" rel="noopener" class="text-brand-medical hover:underline">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/YangCazz" target="_blank" rel="noopener" class="text-brand-medical hover:underline">LinkedIn ↗</a>
        </div>
      </Card>
    </Container>
  </Section>

  <Section bordered class="py-20">
    <Container size="md">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">{locale === 'cn' ? '里程碑' : 'Milestones'}</h2>
      <Timeline entries={timeline} />
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/pages/[locale]/about.astro
git commit -m "feat(pages): add About page with founder + timeline + quote"
```

---

### Task 3.6: Contact page

**Files:**
- Create: `src/pages/[locale]/contact.astro`

- [ ] **Step 1: Write Contact page**

Create `src/pages/[locale]/contact.astro`:
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import Section from '../../components/primitives/Section.astro';
import Container from '../../components/primitives/Container.astro';
import Card from '../../components/primitives/Card.astro';
import { LOCALES, type Locale } from '../../i18n/locales';

export function getStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}

const { locale } = Astro.params as { locale: Locale };

const channels = locale === 'cn' ? [
  { icon: '✉', title: 'Email', value: 'yangcazz@qq.com', href: 'mailto:yangcazz@qq.com', accent: 'medical' as const },
  { icon: '⚡', title: 'GitHub', value: 'YangCazz', href: 'https://github.com/YangCazz', accent: 'platform' as const },
  { icon: '✎', title: 'Blog', value: 'yangcazz.github.io', href: 'https://yangcazz.github.io', accent: 'tools' as const },
] : [
  { icon: '✉', title: 'Email', value: 'yangcazz@qq.com', href: 'mailto:yangcazz@qq.com', accent: 'medical' as const },
  { icon: '⚡', title: 'GitHub', value: 'YangCazz', href: 'https://github.com/YangCazz', accent: 'platform' as const },
  { icon: '✎', title: 'Blog', value: 'yangcazz.github.io', href: 'https://yangcazz.github.io', accent: 'tools' as const },
];

const audiences = locale === 'cn' ? [
  { label: '医院 / 医疗机构', desc: '临床场景对接、科研合作' },
  { label: '投资人', desc: '团队、路线图、商业模式' },
  { label: '技术合作', desc: '联合研发、开源贡献' },
  { label: '招聘', desc: '加入我们,一起做手术 AI' },
] : [
  { label: 'Hospitals / Medical', desc: 'Clinical scenario partnerships, research collaboration' },
  { label: 'Investors', desc: 'Team, roadmap, business model' },
  { label: 'Technical Partners', desc: 'Joint R&D, open-source contribution' },
  { label: 'Careers', desc: 'Join us — build surgical AI together' },
];
---
<BaseLayout title={locale === 'cn' ? '联系' : 'Contact'} locale={locale}>
  <Section class="pt-28 pb-12">
    <Container size="md">
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">
        {locale === 'cn' ? '— 让我们对话 —' : '— LET\'S TALK —'}
      </div>
      <h1 class="text-4xl md:text-5xl font-extrabold mb-4">
        {locale === 'cn' ? '联系我们' : 'Get in Touch'}
      </h1>
      <p class="text-lg text-text-secondary max-w-2xl">
        {locale === 'cn'
          ? '无论你是医院、研究机构、投资人,还是想加入我们的开发者 — 随时联系。'
          : 'Whether you\'re a hospital, research institution, investor, or a developer who wants to join — reach out anytime.'}
      </p>
    </Container>
  </Section>

  <Section class="pb-16">
    <Container size="md">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {channels.map(c => (
          <Card accent={c.accent} href={c.href}>
            <div class="text-3xl mb-3">{c.icon}</div>
            <div class="font-bold mb-1">{c.title}</div>
            <div class="text-sm text-text-secondary">{c.value}</div>
          </Card>
        ))}
      </div>
    </Container>
  </Section>

  <Section bordered class="py-16">
    <Container size="md">
      <h2 class="text-2xl font-bold mb-8">{locale === 'cn' ? '我服务谁' : 'Who I serve'}</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {audiences.map(a => (
          <div class="p-4 rounded-lg bg-bg-raised border border-border-subtle">
            <div class="font-semibold mb-1">{a.label}</div>
            <div class="text-sm text-text-secondary">{a.desc}</div>
          </div>
        ))}
      </div>
    </Container>
  </Section>
</BaseLayout>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/pages/[locale]/contact.astro
git commit -m "feat(pages): add Contact page with channel cards + audience grid"
```

---

### Task 3.7: 404 page

**Files:**
- Create: `src/pages/404.astro`

- [ ] **Step 1: Write 404**

Create `src/pages/404.astro`:
```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import GridBackground from '../components/signature/GridBackground.astro';
---
<BaseLayout title="404" locale="cn">
  <section class="relative min-h-[70vh] flex items-center justify-center px-6">
    <GridBackground opacity={0.05} />
    <div class="relative text-center max-w-md">
      <div class="font-mono text-xs uppercase tracking-[0.2em] text-text-tertiary mb-4">— 404 —</div>
      <h1 class="text-6xl font-extrabold mb-4 bg-clip-text text-transparent" style="background-image: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);">
        Lost in space
      </h1>
      <p class="text-text-secondary mb-8">页面不存在 / Page not found</p>
      <a href="/cn/" class="px-6 py-3 rounded-lg font-semibold text-white inline-block" style="background: linear-gradient(135deg, #60a5fa, #a78bfa);">
        ← Home
      </a>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/404.astro
git commit -m "feat(pages): add 404 page"
```

---

### Task 3.8: Verify full build

- [ ] **Step 1: Build production**

```bash
npm run build 2>&1 | tail -30
```
Expected: build succeeds; pages listed (cn + en × 6 routes + product/solution dynamic + 404).

- [ ] **Step 2: Preview build**

```bash
npm run preview &
sleep 4
curl -s http://localhost:4321/cn/ | grep -c "CazzTech"
curl -s http://localhost:4321/en/products | grep -c "CazzSegmentator"
curl -s http://localhost:4321/cn/solutions/abdominal-ct-analysis | grep -c "腹部"
pkill -f "astro preview"
```
Expected: all > 0.

---

## Phase 4 — Polish (target 1 day)

### Task 4.1: SEO meta + sitemap

**Files:**
- Modify: `src/layouts/BaseLayout.astro` (richer meta)
- Create: `public/robots.txt`
- Install: `@astrojs/sitemap`

- [ ] **Step 1: Install sitemap integration**

```bash
npm install @astrojs/sitemap
```

- [ ] **Step 2: Update astro.config.mjs**

Add sitemap import + integration:
```js
import sitemap from '@astrojs/sitemap';
// ...
integrations: [mdx(), icon(), sitemap()],
```

- [ ] **Step 3: Create robots.txt**

Create `public/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://cazztech.vercel.app/sitemap-index.xml
```

- [ ] **Step 4: Enrich BaseLayout meta**

In `src/layouts/BaseLayout.astro`, add to head before `</head>`:
```astro
    <meta name="theme-color" content="#050810" />
    <meta name="author" content="YangCazz / CazzTech" />
    <link rel="canonical" href={new URL(Astro.url.pathname, Astro.site).toString()} />
    <link rel="alternate" hreflang="zh-CN" href={new URL(Astro.url.pathname.replace(/^\/en\//, '/cn/'), Astro.site).toString()} />
    <link rel="alternate" hreflang="en" href={new URL(Astro.url.pathname.replace(/^\/cn\//, '/en/'), Astro.site).toString()} />
```

- [ ] **Step 5: Verify build**

```bash
npm run build 2>&1 | tail -10
ls dist/sitemap*.xml
```
Expected: sitemap files generated.

- [ ] **Step 6: Commit**

```bash
git add astro.config.mjs public/robots.txt src/layouts/BaseLayout.astro package.json package-lock.json
git commit -m "feat(seo): add sitemap, robots.txt, hreflang, canonical, theme-color"
```

---

### Task 4.2: Tailwind prose verification

- [ ] **Step 1: Install @tailwindcss/typography for prose classes**

```bash
npm install @tailwindcss/typography
```

- [ ] **Step 2: Register plugin in global.css**

Edit `src/styles/global.css`, add after `@import "tailwindcss";`:
```css
@plugin "@tailwindcss/typography";
```

- [ ] **Step 3: Verify prose renders in product detail**

```bash
npm run dev
```
Visit `/cn/products/cazz-segmentator`. Confirm:
- Headings have correct hierarchy
- Tables render with borders + bg
- Code blocks have background
- Lists indented properly

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json src/styles/global.css
git commit -m "feat(styles): add @tailwindcss/typography for prose rendering"
```

---

### Task 4.3: Mobile responsive audit

- [ ] **Step 1: Run dev server**

```bash
npm run dev
```

- [ ] **Step 2: Test mobile viewport (360px-768px)**

In browser DevTools, set viewport to 375px (iPhone). Visit each:
- `/cn/` — Hero stacks vertically (WireframeOrbit hidden on mobile)
- `/cn/products` — Cards reflow to 1 column
- `/cn/products/cazz-segmentator` — Prose readable, tables scroll
- `/cn/solutions` — Cards reflow
- `/cn/about` — Timeline readable
- `/cn/contact` — Channel cards stack

Take screenshots of any layout breaks.

- [ ] **Step 3: Fix any breaks**

Common fixes:
- Add `overflow-x-auto` to tables in prose
- Use `text-xs sm:text-sm` for tight badges
- Hide non-essential elements on mobile via `hidden md:block`

If any fixes applied:
```bash
git add src/
git commit -m "fix(mobile): address layout breaks on small viewports"
```

---

### Task 4.4: Accessibility pass

- [ ] **Step 1: Check semantic HTML**

In each page, verify:
- Exactly one `<h1>`
- Headings nest properly
- `<a>` elements have meaningful text (not "click here")
- Interactive elements have `aria-label` if no visible text
- Images have `alt` (or `aria-hidden` if decorative)

- [ ] **Step 2: Check focus states**

In browser, tab through nav and cards:
- Visible focus ring (Tailwind default is OK)
- Skip-link to main? (optional, add if missing)

Add a skip-link to BaseLayout (between `<body>` and `<Nav>`):
```astro
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-bg-elevate focus:px-4 focus:py-2 focus:rounded">
      Skip to content
    </a>
```
And add `id="main"` to the `<main>` tag.

- [ ] **Step 3: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat(a11y): add skip-link to main content"
```

---

### Task 4.5: Lighthouse audit

- [ ] **Step 1: Build for production**

```bash
npm run build
npm run preview &
sleep 4
```

- [ ] **Step 2: Run Lighthouse (via Chrome DevTools or CLI)**

If lighthouse CLI installed:
```bash
npx -y lighthouse http://localhost:4321/cn/ --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=./lighthouse-cn.json --chrome-flags="--headless"
```

Otherwise use Chrome DevTools → Lighthouse panel on `http://localhost:4321/cn/`.

- [ ] **Step 3: Check scores**

Targets:
- Performance: ≥ 95
- Accessibility: ≥ 95
- Best Practices: ≥ 95
- SEO: 100

Address any sub-100 issues:
- LCP slow → check Hero font loading, add `font-display: swap`
- CLS > 0.1 → fix WireframeOrbit causing shift
- Missing meta description → check BaseLayout

- [ ] **Step 4: Stop preview**

```bash
pkill -f "astro preview"
```

- [ ] **Step 5: Commit any fixes**

```bash
git status
git add src/ public/
git commit -m "perf: address Lighthouse findings"
```

---

### Task 4.6: Update README + final tag

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Update README**

Overwrite `README.md`:
```markdown
# CazzTech Website (v2)

> 公司官网 — 双语 (中 / EN)、面向医疗机构与投资人 + 技术社区。

**在线地址:** [cazztech.vercel.app](https://cazztech.vercel.app)
**设计稿:** [design/2026-06-11-rebuild-design.md](design/2026-06-11-rebuild-design.md)

## 技术栈

- **框架:** Astro 5(静态生成 + Content Collections)
- **样式:** Tailwind CSS 4 + 自定义 design tokens
- **i18n:** `/cn/*` + `/en/*` 独立 URL 路由
- **测试:** Vitest(纯逻辑模块)
- **部署:** Vercel

## 信息架构

- `/cn/` 与 `/en/` 双语镜像
- **Solutions** — 临床场景视角(面向医院 / 投资人)
- **Products** — 项目视角(面向技术社区)
- About / Research / Contact

## 开发

```bash
npm install
npm run dev          # 开发服务器
npm run test         # 单元测试
npm run build        # 生产构建
npm run preview      # 预览构建
```

访问 `http://localhost:4321/components` 查看组件库预览(开发用)。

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
│   └── components.astro  组件预览(dev)
└── styles/            tokens + global + prose
```

## 添加新产品

1. 创建 `src/content/products/cn/<slug>.md` 与 `src/content/products/en/<slug>.md`
2. 填写 frontmatter(参考现有文件):title / tagline / category / domain / status / github / techStack
3. 写正文 Markdown
4. 重启 dev server,产品自动出现在 `/products` 与首页

## 添加新场景(Solution)

1. 创建 `src/content/solutions/{cn,en}/<slug>.md`
2. 填写 frontmatter:title / tagline / audience / products / problem / metrics
3. 写正文 Markdown
4. 重启 dev server,场景自动出现

## 部署

推 master → Vercel 自动构建。
```

- [ ] **Step 2: Commit + tag v2 release**

```bash
git add README.md
git commit -m "docs: update README for v2"
git tag -a v2.0.0 -m "v2 website rebuild — bilingual, dual-audience, 15-component library"
git tag -l
```
Expected: `v1-snapshot` and `v2.0.0` both listed.

---

## Final Verification

- [ ] All pages load in both `/cn/` and `/en/` locales
- [ ] LangSwitcher swaps preserving the current path
- [ ] WireframeOrbit rotates and pulses on desktop, gracefully simplified on mobile (`prefers-reduced-motion` respected)
- [ ] Tests pass: `npm run test`
- [ ] Build clean: `npm run build`
- [ ] Lighthouse ≥ 95 perf / a11y / best-practices, SEO 100
- [ ] `/components` preview shows all 15 components
- [ ] All v2 tasks committed; v2.0.0 tag created

---

## Backlog (out of scope for this plan)

- Three.js upgrade for WireframeOrbit
- Blog RSS integration on `/research`
- Contact form backend (Formspree → self-hosted)
- Analytics (Plausible / Umami)
- Light/dark theme switcher
- GitHub stars live fetch in production build
