#!/usr/bin/env node
// 统一 lint 入口：全量检查与单文件检查走同一个命令。
//
//   npm run lint                 # 检查整个仓库
//   npm run lint -- src/lib      # 只检查指定路径
//   npm run lint -- --fix        # 自动修复
//
// 为什么要这一层：Windows 下 Node 的 process.env 只有 'Path'（没有 'PATH'），
// @bassist/lint 在给 oxlint 子进程拼 PATH 时会得到 "<dir>;undefined"，
// 类型感知检查因此报 '"node" is not recognized'。这里先把 PATH 归一化成大写键，
// 再调用 basslint，让 Windows 本地与 CI（Linux）行为一致。

import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'

const require = createRequire(import.meta.url)

// @bassist/lint 的 exports 没有开放 package.json 与 bin，这里借一个已公开的子路径定位包目录。
const packageRoot = resolve(dirname(require.resolve('@bassist/lint/tailwindcss')), '..')
const entry = resolve(packageRoot, 'bin', 'basslint.mjs')

const env = { ...process.env }
const pathValue = env.PATH ?? env.Path ?? env.path
for (const key of Object.keys(env)) {
  if (key.toLowerCase() === 'path') delete env[key]
}
if (pathValue) env.PATH = pathValue

const result = spawnSync(process.execPath, [entry, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env
})

process.exitCode = result.status ?? 1
