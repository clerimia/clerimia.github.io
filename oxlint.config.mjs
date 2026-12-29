// @ts-check
// 单一 lint 入口的配置：Oxlint 代码检查 + 工程结构规则 + Tailwind CSS 类名检查。
// 预设来自 @bassist/lint；取舍理由见仓库 README「工具链」一节。
import preset from '@bassist/lint/oxlint' with { type: 'json' }
import structure from '@bassist/lint/structure' with { type: 'json' }

import tailwind from './tailwind.lint.mjs'

/** @type {import('oxlint').OxlintConfig} */
export default {
  ...preset,
  ...structure,
  ...tailwind.oxlint,
  jsPlugins: [...structure.jsPlugins, ...tailwind.oxlint.jsPlugins],
  rules: {
    ...preset.rules,
    ...structure.rules,
    ...tailwind.oxlint.rules,

    // 仓库沿用 `export function` 声明式风格，函数体量由 max-lines-per-function 约束，
    // 不强制改成箭头函数表达式。
    'func-style': 'off',

    // Shiki 约定用 `_shiki_notation` / `__raw` 这类下划线标识符传递数据，
    // 未使用的占位参数统一以 `_` 命名，这两种情况都不是缺陷。
    'no-underscore-dangle': [
      'error',
      { allow: ['__raw', '_shiki_notation'], allowInObjectDestructuring: true }
    ],
    'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],

    // `== null` 是仓库里表达「空值」的惯用写法，只放行这一个场景。
    eqeqeq: ['error', 'always', { null: 'ignore' }],

    // 下面这组是 typescript-eslint 的严格档规则，在 Astro 项目里噪音远大于收益：
    // entry.data 天然是宽松类型，参数不变性也不是本仓库的写法约定。
    // 类型安全仍由 `npm run check`（astro check）与类型感知规则里的断言类规则兜底。
    'prefer-readonly-parameter-types': 'off',
    'strict-boolean-expressions': 'off',
    'typescript/strict-boolean-expressions': 'off',
    'typescript/no-unsafe-member-access': 'off',
    'typescript/no-unsafe-assignment': 'off',
    'typescript/no-unsafe-call': 'off',
    'typescript/no-unsafe-argument': 'off',
    'typescript/no-unsafe-return': 'off',
    'typescript/no-confusing-void-expression': 'off',
    'typescript/prefer-ts-expect-error': 'off',
    'require-unicode-regexp': 'off',
    'max-depth': 'off',

    // 类名写法简化属于风格偏好，不是缺陷；类名是否存在、是否冲突才需要拦。
    'better-tailwindcss/enforce-canonical-classes': 'off'
  },
  overrides: [
    ...(structure.overrides ?? []),
    {
      // 测试与夹具会故意构造不完整的领域对象，这里放宽类型断言规则。
      files: ['**/*.{test,spec}.ts', '**/test-fixtures.ts'],
      rules: {
        'typescript/no-unsafe-type-assertion': 'off',
        'typescript/no-unnecessary-type-assertion': 'off'
      }
    },
    {
      // 生成脚本会拼接类名去产出 CSS，静态检查看不出来，也不参与 Tailwind 编译。
      files: ['scripts/**/*.{js,mjs,ts}'],
      rules: {
        'better-tailwindcss/no-concatenated-classes': 'off'
      }
    }
  ]
}
