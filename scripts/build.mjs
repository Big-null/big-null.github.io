import { spawnSync } from 'node:child_process'
import { globSync, renameSync } from 'node:fs'
import { join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const windows = process.platform === 'win32'
const env = { ...process.env }
if (windows) {
  // Serialize filesystem work within each export worker to avoid Windows mkdir races.
  env.UV_THREADPOOL_SIZE ??= '1'
}

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'))
const build = spawnSync(
  process.execPath,
  [next, 'build', ...process.argv.slice(2)],
  {
    env,
    stdio: 'inherit',
  },
)

if (build.error) throw build.error
if (build.status !== 0) process.exit(build.status ?? 1)

if (windows) {
  // Next.js writes nested segment files on Windows, but the router requests dot-separated names.
  // https://github.com/vercel/next.js/issues/85374
  const out = fileURLToPath(new URL('../out/', import.meta.url))
  for (const file of globSync('**/__next.*/**/*.txt', { cwd: out })) {
    const flattened = file.replace(/(__next\..*)/, (segments) =>
      segments.split(sep).join('.'),
    )
    renameSync(join(out, file), join(out, flattened))
  }
}
