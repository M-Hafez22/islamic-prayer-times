/**
 * Build the browser extension
 *
 * Usage: node scripts/build-extension.mjs <firefox|chrome>
 *
 * Output:
 *   dist/<browser>/                                  unpacked extension
 *   dist/islamic-prayer-times-<browser>-<version>.zip
 */
import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const browsers = ['firefox', 'chrome']
const browser = process.argv[2]

if (!browsers.includes(browser)) {
  console.error(`Usage: node scripts/build-extension.mjs <${browsers.join('|')}>`)
  process.exit(1)
}

const readJson = path => JSON.parse(readFileSync(path, 'utf8'))
const run = (command, args, env = {}) => {
  const { status } = spawnSync([command, ...args].join(' '), {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, ...env },
  })
  if (status !== 0) process.exit(status ?? 1)
}

const { version } = readJson('package.json')
const buildPath = `dist/${browser}`

// Build the app with relative paths and no inline scripts (blocked by the extension CSP)
run('react-scripts', ['build'], {
  BUILD_PATH: buildPath,
  PUBLIC_URL: '.',
  INLINE_RUNTIME_CHUNK: 'false',
  GENERATE_SOURCEMAP: 'false',
})

// Replace the web app manifest with the extension manifest
const manifest = {
  ...readJson('extension/manifest.json'),
  ...readJson(`extension/manifest.${browser}.json`),
  version,
}
writeFileSync(`${buildPath}/manifest.json`, JSON.stringify(manifest, null, 2) + '\n')

// Package
run('web-ext', [
  'build',
  '--source-dir', buildPath,
  '--artifacts-dir', 'dist',
  '--filename', `islamic-prayer-times-${browser}-${version}.zip`,
  '--overwrite-dest',
])
