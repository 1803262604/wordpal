import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const androidDir = path.join(root, 'android');
const androidStudioJdk = 'C:\\Program Files\\Android\\Android Studio\\jbr';
const androidSdk = 'C:\\Users\\Administrator\\AppData\\Local\\Android\\Sdk';
const localGradle = path.join(root, '.gradle-dist', 'gradle-8.14.3', 'bin', 'gradle.bat');
const wrapperGradle = path.join(androidDir, 'gradlew.bat');
const gradle = existsSync(localGradle) ? localGradle : wrapperGradle;

const env = {
  ...process.env,
  JAVA_HOME: process.env.JAVA_HOME || androidStudioJdk,
  ANDROID_HOME: process.env.ANDROID_HOME || androidSdk,
  ANDROID_SDK_ROOT: process.env.ANDROID_SDK_ROOT || androidSdk
};

env.Path = [
  path.join(env.JAVA_HOME, 'bin'),
  path.join(env.ANDROID_HOME, 'cmdline-tools', 'latest', 'bin'),
  path.join(env.ANDROID_HOME, 'platform-tools'),
  env.Path || env.PATH || ''
].join(path.delimiter);

const result = spawnSync(gradle, ['assembleDebug'], {
  cwd: androidDir,
  env,
  stdio: 'inherit',
  shell: true
});

if (result.error) {
  console.error(result.error.message);
}

process.exit(result.status ?? 1);
