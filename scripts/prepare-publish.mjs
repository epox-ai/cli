/**
 * Turns `dist/` (after `tsc -p tsconfig.build.json`) into the package published to npm as `@epox-ai/cli`.
 * Node does not strip types inside node_modules, so npm gets compiled JavaScript, never the `.ts` sources.
 * The published manifest is written here, from the workspace one, so the workspace package stays private
 * and nothing but the compiled CLI, its README and its licence ships.
 */
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NPM_NAME, PUBLIC_REPO } from './npm-identity.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const workspace = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));

const manifest = {
  name: NPM_NAME,
  version: workspace.version,
  description: workspace.description,
  keywords: ['epox', 'ecommerce', 'product-photos', 'ai', 'mcp', 'cli', 'shopify', 'woocommerce'],
  homepage: 'https://www.epox.ai/developers',
  bugs: { email: 'support@epox.ai' },
  repository: { type: 'git', url: `git+${PUBLIC_REPO}.git` },
  license: 'MIT',
  author: { name: 'Epox', email: 'hello@epox.ai', url: 'https://www.epox.ai' },
  type: 'module',
  bin: { epox: 'src/bin.js' },
  main: './src/index.js',
  types: './src/index.d.ts',
  exports: { '.': { types: './src/index.d.ts', default: './src/index.js' }, './package.json': './package.json' },
  files: ['src/**/*.js', 'src/**/*.d.ts', 'README.md', 'LICENSE'],
  engines: workspace.engines,
  dependencies: workspace.dependencies,
  publishConfig: { access: 'public' },
};

await writeFile(join(root, 'dist', 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
await copyFile(join(root, 'README.npm.md'), join(root, 'dist', 'README.md'));
await copyFile(join(root, 'LICENSE'), join(root, 'dist', 'LICENSE'));
console.log(`dist/ ready: ${manifest.name}@${manifest.version}`);
