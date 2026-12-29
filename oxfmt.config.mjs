// @ts-check
// Oxfmt 格式化配置。沿用仓库既有的 Prettier 口径（printWidth 100、无分号、单引号、
// JSX 单引号、不加尾逗号），换工具不换风格，避免全仓格式化噪音。
import preset from '@bassist/lint/oxfmt' with { type: 'json' }

export default {
  ...preset,
  printWidth: 100,
  semi: false,
  singleQuote: true,
  jsxSingleQuote: true,
  trailingComma: 'none',
  bracketSpacing: true,
  arrowParens: 'always',
  quoteProps: 'as-needed',
  endOfLine: 'lf',
  tabWidth: 2,
  useTabs: false,

  // 导入顺序沿用仓库原有约定：框架 → 官方集成 → 第三方 → 站内别名 → 相对路径。
  // 别名优先级与 prettier.config.mjs 保持一致，.ts 与 .astro 的顺序不会打架。
  sortImports: {
    newlinesBetween: true,
    customGroups: [
      { groupName: 'astro', elementNamePattern: ['astro', 'astro:*'] },
      { groupName: 'astrojs', elementNamePattern: ['@astrojs/*'] },
      { groupName: 'aliasTypes', elementNamePattern: ['@/types/*'] },
      { groupName: 'aliasLayouts', elementNamePattern: ['@/layouts/*'] },
      { groupName: 'aliasPages', elementNamePattern: ['@/pages/*'] },
      { groupName: 'aliasComponents', elementNamePattern: ['@/components/*'] },
      { groupName: 'aliasLib', elementNamePattern: ['@/lib/*', '@/utils', '@/utils/*'] },
      { groupName: 'aliasPlugins', elementNamePattern: ['@/plugins/*'] },
      { groupName: 'aliasAssets', elementNamePattern: ['@/assets/*'] },
      { groupName: 'aliasSiteConfig', elementNamePattern: ['@/site-config'] }
    ],
    groups: [
      'astro',
      'astrojs',
      'type-external',
      'external',
      'aliasTypes',
      'aliasLayouts',
      'aliasPages',
      'aliasComponents',
      'aliasLib',
      'aliasPlugins',
      'aliasAssets',
      'aliasSiteConfig',
      'internal',
      'parent',
      'sibling',
      'index',
      'unknown'
    ]
  }

  // 注意：不启用 astro 格式化。oxfmt 0.82 的 Astro 支持会改写属性引号风格，
  // 并且会破坏内联 <script> 内容；.astro 文件仍由 Prettier 负责格式化。
}
