import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const htmlPath = path.join(root, 'src', 'index.html');
const docsDir = path.join(root, 'docs');
const html = fs.readFileSync(htmlPath, 'utf8');

const failures = [];

function fail(message) {
  failures.push(message);
}

function assertIncludes(source, needle, label) {
  if (!source.includes(needle)) {
    fail(`缺少关键内容：${label}`);
  }
}

const scriptMatches = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
if (scriptMatches.length === 0) {
  fail('没有找到内联脚本');
}

scriptMatches.forEach((match, index) => {
  try {
    new vm.Script(match[1], { filename: `src/index.html inline script ${index + 1}` });
  } catch (error) {
    fail(`内联脚本 ${index + 1} 语法错误：${error.message}`);
  }
});

[
  ['id="page-home"', '首页容器'],
  ['id="page-learn"', '学习页容器'],
  ['id="page-review"', '复习页容器'],
  ['id="page-profile"', '我的页容器'],
  ['id="progressRing"', '首页进度环'],
  ['id="wordCard"', '学习卡片'],
  ['id="reviewCard"', '复习卡片'],
  ['id="memoryChart"', '记忆统计图表'],
  ['id="dailyQuoteCard"', '首页每日一句主卡片'],
  ['home-progress-strip home-summary', '首页进度状态条'],
  ['mini-calendar-card', '首页迷你打卡日历'],
  ['reviewQueue', '复习队列字段'],
  ['stats.totalLearned', '已掌握统计口径']
].forEach(([needle, label]) => assertIncludes(html, needle, label));

const pageRule = html.match(/\.page\s*\{[\s\S]*?\n\s*\}/);
if (!pageRule) {
  fail('缺少 .page 样式规则');
} else if (/width\s*:\s*100%/.test(pageRule[0])) {
  fail('.page 不能设置 width: 100%，否则会与左右 padding 叠加导致直接打开 HTML 时横向裁切');
}

if (html.includes('grid-2 home-summary')) {
  fail('首页汇总区不应再使用两列 grid-2 home-summary，避免统计卡片横向溢出');
}

const mojibakePattern = /[锛绔€瑙勭紪]|馃|鉁|鈫|蓹|藞/;
const filesToCheck = [
  htmlPath,
  path.join(root, 'AGENT.md'),
  path.join(root, 'AGENTS.md'),
  path.join(root, 'CLAUDE.md'),
  ...fs.readdirSync(docsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => path.join(docsDir, file)),
  ...fs.readdirSync(path.join(root, 'dev-logs'))
    .filter((file) => file.endsWith('.md'))
    .map((file) => path.join(root, 'dev-logs', file))
];

filesToCheck.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  if (mojibakePattern.test(content)) {
    fail(`疑似乱码残留：${path.relative(root, filePath)}`);
  }
});

if (failures.length) {
  console.error('WordPal 检查失败：');
  failures.forEach((message) => console.error(`- ${message}`));
  process.exit(1);
}

console.log('WordPal 检查通过：HTML 脚本、关键节点和文档编码均正常。');
