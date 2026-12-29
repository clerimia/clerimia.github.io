#!/usr/bin/env node
// 统一 lint 入口：全量检查与单文件检查走同一个命令。
//
//   npm run lint                 # 检查整个仓库
//   npm run lint -- src/lib      # 只检查指定路径
//   npm run lint -- --fix        # 自动修复
//
// 为什么要这一层：
// 1. Windows 下 Node 的 process.env 只有 'Path'（没有 'PATH'），
//    @bassist/lint 在给 oxlint 子进程拼 PATH 时会得到 "<dir>;undefined"，
//    类型感知检查因此报 '"node" is not recognized'。这里先把 PATH 归一化成大写键。
// 2. 类型感知规则依赖 Astro 生成的类型声明（.astro/types.d.ts 与 .astro/content.d.ts）。
//    它们由 `astro sync` 生成、不入库，全新检出（CI  runner、本地新克隆）里并不存在；
//    缺了它们，`astro:content` 的 CollectionEntry 会退化成 error 类型，
//    no-redundant-type-constituents 与 no-unsafe-type-assertion 会直接报错。
//    所以 lint 前先生成类型，让全新检出、本地与 CI 的结果一致。

import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// @bassist/lint 的 exports 没有开放 package.json 与 bin，这里借一个已公开的子路径定位包目录。
const packageRoot = resolve(dirname(require.resolve('@bassist/lint/tailwindcss')), '..')
const entry = resolve(packageRoot, 'bin', 'basslint.mjs')

const env = { ...process.env }
const pathValue = env.PATH ?? env.Path ?? env.path
for (const key of Object.keys(env)) {
  if (key.toLowerCase() === 'path') delete env[key]
}
if (pathValue) env.PATH = pathValue

// 生成 Astro 类型声明。用当前 Node 直接跑 astro 的 CLI，不依赖平台的可执行文件后缀，
// 也不依赖全局 PATH，所以 Windows 与 Linux 走的是同一条路径。
const astroCli = resolve(dirname(require.resolve('astro/package.json')), 'bin', 'astro.mjs')
const sync = spawnSync(process.execPath, [astroCli, 'sync'], {
  cwd: repoRoot,
  stdio: 'inherit',
  env
})
if (sync.status !== 0) {
  console.error('astro sync 失败：类型感知检查缺少 astro:content 的类型声明。')
  process.exit(sync.status ?? 1)
}

const result = spawnSync(process.execPath, [entry, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env
})

process.exitCode = result.status ?? 1
