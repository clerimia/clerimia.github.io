# clerimia

个人技术博客。Astro 6 + React 19 + Tailwind CSS 4 + shadcn/ui，内容用 Astro Content Collections 管理，
静态搜索用 Pagefind，公式用 KaTeX。

两套主题：**叶睦**（日间，安静轻盈）与 **墨提斯**（夜间，开放戏剧），共用同一套信息架构、
布局与组件语言。绿色是跨主题的共同身份。

- 设计方向与令牌：[DESIGN.md](./DESIGN.md)
- 协作与开发约定：[AGENTS.md](./AGENTS.md)

## 环境要求

- Node.js `^20.19.0 || >=22.12.0`（类型感知检查对版本有下限要求）
- npm 11（`package-lock.json` 由 npm 11 生成，CI 用同一大版本）

## 本地开发

```sh
npm install
npm run dev          # 开发服务器
npm run dev:check    # 开发服务器 + astro check 监听
npm run sync         # 只生成 .astro 类型
```

## 构建与校验

```sh
npm run build        # astro check → astro build → postbuild（站点地图清理）→ pagefind（搜索索引）
npm run verify:build # 对照 urls.txt 的 67 条黄金路由，确认历史地址没丢、正文仍是服务端渲染
npm run preview      # 本地预览 dist
```

`verify:build` 是发布前的硬门槛：任何一条历史地址消失，或文章正文退回客户端渲染，它都会失败。

## 质量门禁

```sh
npm run lint             # 全量检查：代码、目录分层、中文排版、JSON 排序与查重
npm run lint -- src/lib  # 只检查指定路径（和全量同一个入口）
npm run lint -- --fix    # 自动修复
npm run check            # astro check：TypeScript 类型检查
npm test                 # vitest 单测
```

`npm run lint` 与 `npm run lint -- <路径>` 走的是同一个命令，不会出现「全量过了但单文件没查」的情况。

lint 入口会先跑一次 `astro sync`，生成 `.astro/` 下的类型声明。类型感知规则要用
`astro:content` 的 `CollectionEntry`，而这些声明不入库；全新检出（CI runner 或本机新克隆）
里缺了它们，`CollectionEntry` 会退化成 `error` 类型，检查会误报成一片红色。所以检查前先把
类型生成好，让 CI 与本机跑出同一个结果。

### 工具链

检查与格式化统一由 [`@bassist/lint`](https://github.com/chengpeiquan/basslint) 一个入口承担，
底层是 Oxlint 与 Oxfmt：

| 关注点 | 由谁负责 |
| --- | --- |
| 代码检查（含类型感知） | Oxlint |
| 目录分层 | `bassist/no-flat-directory`、`bassist/no-unlayered-large-file` 插件规则，默认报错级 |
| JS/TS 格式 | Oxfmt（导入顺序同时按仓库约定排序） |
| Tailwind CSS 类名 | `better-tailwindcss` 插件：未知类名、冲突、重复 |
| 中文排版 | AutoCorrect（Markdown 中西文与数字之间的空格、中文标点） |
| JSON / JSONC | 键按自然顺序排序、重复键检查、注释保留 |

配置文件：

- `oxlint.config.mjs` —— 规则与取舍
- `oxfmt.config.mjs` —— 格式与导入顺序
- `tailwind.lint.mjs` —— Tailwind CSS 检查入口
- `.basslintignore` —— 明确不检查的文件（第三方 skill 资源、带注释的 `tsconfig.json`）

几处刻意的取舍：

- **不再用 ESLint 与 Prettier。** 两套工具链并跑时，AI 容易只跑其中一套就以为收工；
  现在只有 `npm run lint` 一个入口。
- **`.astro` 文件不做自动格式化。** Oxfmt 0.82 的 Astro 支持会改写属性引号风格，并破坏内联
  `<script>` 内容；Prettier 插件在本仓库解析不了 `src/components/comments/Giscus.astro`，
  且现有 `.astro` 文件本来也不符合它的输出。它们仍会被 Oxlint 检查代码问题。
- **部分严格档规则被关掉**（`prefer-readonly-parameter-types`、各类 `no-unsafe-*`、
  `strict-boolean-expressions` 等）。这些规则在 Astro 项目里噪音远大于收益，类型安全仍由
  `npm run check` 与类型感知规则里的断言类规则兜底。
- **Markdown 排版只覆盖 `.md`。** 博客长文目前是 `.mdx`，不在这套检查的射程内。

## 目录结构

```text
src/
├── assets/            # 图片资源
├── components/        # 站点组件
│   ├── about/ blog/ comments/ design/ home/ islands/ links/ site/ tags/ ui/
├── config/            # 站点配置（Giscus 等）
├── content/           # 内容集合：blog / notes / musings
│   └── <slug>/index.md(x)
├── layouts/           # 页面骨架：BaseLayout / ContentLayout / BlogPost / IndividualPage
├── lib/               # 纯函数与数据访问：content / knowledge / posts / seo / tags / ui / utils
├── pages/             # 路由
├── plugins/           # Markdown 渲染插件（Shiki、标题锚点等）
└── styles/            # 样式入口与令牌
    ├── global.css     # 样式入口
    ├── tokens.css     # 颜色、排版、尺度的唯一来源
    ├── prose.css      # 正文排版覆盖
    └── site/          # 按区域拆分的站点样式

scripts/               # 构建与校验脚本：lint / postbuild / verify-build / sync-color-docs
public/                # 静态资源（含 links.json 友链数据）
urls.txt               # 黄金路由清单，verify:build 的比对基准
```

内容集合的 schema 在 `src/content.config.ts`。文章用 `draft: true` 表示草稿（生产构建不产出路由），
长文用 `section: 'essays'` 标记，公开地址归到 `/musings`。

## 部署与发布

站点发布到 GitHub Pages，由 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) 负责，
推送到 `main` 或手动触发（workflow_dispatch）即发布：

```text
checkout → setup node → npm ci → npm run lint → npm test → npm run build → npm run verify:build → 上传产物 → 部署
```

检查、单测、构建、路由校验四步全绿才会部署，任一步失败都会中断发布。

本地想看发布效果：

```sh
npm run build
npm run preview
```

改动 `src/styles/tokens.css` 的色值后，运行 `node scripts/sync-color-docs.mjs` 同步 DESIGN.md 里的
令牌表与「色彩与信息职责」一节。
