import { existsSync, mkdirSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sdk = process.env.ANDROID_HOME || 'C:\\Users\\Administrator\\AppData\\Local\\Android\\Sdk';
const avdName = process.env.WORDPAL_AVD || 'WordPal_API36';
const apk = path.join(root, 'android', 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
const adb = path.join(sdk, 'platform-tools', 'adb.exe');
const emulator = path.join(sdk, 'emulator', 'emulator.exe');

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', shell: false, ...options });
  if (result.error) {
    console.error(result.error.message);
  }
  return result.status ?? 1;
}

function start() {
  if (!existsSync(emulator)) {
    console.error(`找不到 emulator: ${emulator}`);
    process.exit(1);
  }
  const child = spawn(emulator, ['-avd', avdName, '-gpu', 'auto'], {
    cwd: path.dirname(emulator),
    detached: true,
    stdio: 'ignore',
    windowsHide: false
  });
  child.unref();
  console.log(`已启动模拟器: ${avdName}`);
}

function install() {
  if (!existsSync(apk)) {
    console.error(`找不到 APK，请先运行 npm.cmd run android:build: ${apk}`);
    process.exit(1);
  }
  const installStatus = run(adb, ['install', '-r', apk]);
  if (installStatus !== 0) process.exit(installStatus);
  process.exit(run(adb, ['shell', 'monkey', '-p', 'com.eason.wordpal', '-c', 'android.intent.category.LAUNCHER', '1']));
}

function screenshot() {
  const outDir = path.join(root, 'dev-logs');
  mkdirSync(outDir, { recursive: true });
  const remote = '/sdcard/wordpal-screen.png';
  const local = path.join(outDir, 'emulator-wordpal.png');
  let status = run(adb, ['shell', 'screencap', '-p', remote]);
  if (status !== 0) process.exit(status);
  status = run(adb, ['pull', remote, local]);
  if (status === 0) {
    console.log(local);
  }
  process.exit(status);
}

function volume() {
  let status = 0;
  for (let i = 0; i < 15; i += 1) {
    status = run(adb, ['shell', 'input', 'keyevent', '24']);
    if (status !== 0) break;
  }
  process.exit(status);
}

const action = process.argv[2];
if (action === 'start') start();
else if (action === 'install') install();
else if (action === 'screenshot') screenshot();
else if (action === 'volume') volume();
else {
  console.error('用法: node scripts/emulator.mjs <start|install|screenshot|volume>');
  process.exit(1);
}
