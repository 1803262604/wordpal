import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'promo', 'export');
const remotionCli = path.join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
const browserExecutable =
  process.env.REMOTION_BROWSER_EXECUTABLE ??
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const stills = [
  ['5s', 150],
  ['10s', 300],
  ['15s', 450],
  ['19s', 570],
];

fs.mkdirSync(outDir, {recursive: true});

for (const [label, frame] of stills) {
  const output = path.join(outDir, `wordpal-cyber-promo-${label}.png`);
  const args = [
    remotionCli,
    'still',
    'remotion/src/index.ts',
    'WordPalCyberPromo',
    output,
    `--frame=${frame}`,
    '--scale=0.35',
    '--chrome-mode=chrome-for-testing',
    `--browser-executable=${browserExecutable}`,
  ];

  console.log(`Rendering ${label} still -> ${path.relative(root, output)}`);
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    shell: false,
    stdio: 'inherit',
  });

  if (result.error) {
    console.error(result.error.message);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
