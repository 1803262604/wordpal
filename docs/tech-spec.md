# WordPal 技术规格

> Version: 1.1 | Date: 2026-06-09

## 1. 技术选型

| 技术 | 版本/来源 | 用途 |
|------|-----------|------|
| HTML5 | 标准 | 页面结构 |
| CSS | 原生 | 移动端界面样式与动画 |
| JavaScript | ES6+ 原生 | 路由、数据管理、交互 |
| Canvas API | 原生 | 进度环、词汇量曲线 |
| Web Speech API | 原生 `speechSynthesis` | 单词发音 |
| localStorage | 原生 | 数据持久化 |

原则：单文件原型，除浏览器原生能力外不引入运行时依赖。

## 2. 数据模型

### 2.1 单词对象

```js
const wordSchema = {
  id: Number,
  english: String,
  phonetic: String,
  chinese: String,
  difficulty: String,
  exampleEn: String,
  exampleZh: String,
  synonyms: Array,
  antonyms: Array,
  book: 'cet4' | 'postgrad' | 'ielts',
  status: 'new' | 'learning' | 'mastered',
  reviewStage: Number,
  nextReview: Number | null,
  reviewHistory: [
    { date: Number, result: 'known' | 'fuzzy' | 'unknown' }
  ]
};
```

### 2.2 用户统计对象

```js
const userStatsSchema = {
  streakDays: Number,
  totalLearned: Number,
  totalHours: Number,
  accuracy: Number,
  dailyTarget: Number,
  dailyProgress: Number,
  dailyHistory: [
    { date: 'YYYY-MM-DD', count: Number }
  ],
  reviewQueue: Array,
  badges: Array
};
```

`reviewQueue` 保存待复习单词 ID。页面初始化时会把已到期的 `nextReview` 单词合并进队列，以兼容旧数据。

## 3. localStorage

| Key | Value | 说明 |
|-----|-------|------|
| `wordpal_words` | JSON Array | 单词数据与复习状态 |
| `wordpal_stats` | JSON Object | 用户统计数据 |
| `wordpal_initialized` | String | 是否已初始化 Mock 数据 |

读取失败时回退到 Mock 数据，写入失败时显示 Toast 提示。

## 4. 当前页面方案

当前方案为 4 个底部 Tab：

- 首页：今日进度、连续打卡、打卡日历、推荐词书、每日一句
- 学习页：词书切换、单词卡片、3D 翻转、发音、左右切词、认识/不认识标记
- 复习页：待复习队列、卡片翻转、认识/模糊/不认识反馈、间隔时间计算
- 我的：用户信息、统计数字、词汇量曲线、成就徽章

方案已调整：旧文档/日志中提到的“最近学习记录”和“学习热力图”不是当前验收项。

## 5. 间隔复习规则

| 反馈 | 下次复习 | 状态变化 |
|------|----------|----------|
| 认识 | 7 天后 | 阶段 +1，阶段 >= 5 时标记掌握 |
| 模糊 | 2 天后 | 阶段 -1，保持 learning |
| 不认识 | 10 分钟后 | 阶段归 0，保持 learning |

## 6. 验证方式

项目提供基础检查脚本：

```bash
npm run check
```

检查内容：

- HTML 中非外部脚本的 JavaScript 语法
- 关键 DOM 节点是否存在
- 文档是否仍存在明显 mojibake 片段
