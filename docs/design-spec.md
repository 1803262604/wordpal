# WordPal UI 设计规范

> Version: 1.1 | Date: 2026-06-09

## 1. 色彩系统

| 变量 | 色值 | 用途 |
|------|------|------|
| `--primary` | `#7FD1AE` | 主色，薄荷绿 |
| `--primary-dark` | `#5CBF9A` | 主色加深，按压/强调 |
| `--primary-light` | `#A8E6CF` | 主色浅色背景 |
| `--bg` | `#F8F5EF` | 页面背景 |
| `--card-bg` | `#FFFFFF` | 卡片背景 |
| `--text` | `#1A1A2E` | 主文本 |
| `--text-secondary` | `#6B7280` | 次级文本 |
| `--text-muted` | `#9CA3AF` | 占位/弱化文本 |
| `--success` | `#22C55E` | 认识 |
| `--warning` | `#F59E0B` | 模糊 |
| `--danger` | `#EF4444` | 不认识 |

## 2. 字体

- 字体栈：`SF Pro Display`, `Noto Sans SC`, `Source Han Sans SC`, system sans-serif
- 单词展示：Georgia / Times New Roman，营造词典感
- 页面主标题：28px / 700
- 模块标题：18px / 700
- 正文：14-16px / 400
- 辅助文本：11-13px / 400-600

## 3. 间距与布局

- 移动端基准：390px 宽度
- 桌面端：容器最大 390px 居中
- 基础间距：8px 网格
- 页面内边距：16px
- 底部导航高度：64px

## 4. 圆角与阴影

| 元素 | 圆角 | 阴影 |
|------|------|------|
| 普通卡片 | 12px | `0 2px 8px rgba(0,0,0,0.06)` |
| 单词/复习主卡片 | 16px | `0 4px 20px rgba(0,0,0,0.08)` |
| 按钮 | 12px / 胶囊 | 无或轻微反馈 |
| 底部导航 | 0 | `0 -2px 10px rgba(0,0,0,0.05)` |

## 5. 动画

| 动画 | 时长 | 说明 |
|------|------|------|
| 页面切换 | 300ms | opacity + translateY |
| 卡片翻转 | 600ms | 3D rotateY |
| 按钮按压 | 150ms | scale |
| Toast | 300ms | translateY |
| 切词 | 220-260ms | 横向滑入滑出 |

## 6. 当前界面原则

- 首屏直接进入应用，不做营销落地页
- 以卡片承载独立信息，不做卡片套卡片
- 工具和导航优先使用 SVG 图标，不使用 emoji 作为主要 UI
- 文本必须在 390px 与更窄移动端内可读、不溢出
