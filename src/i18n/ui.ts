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
