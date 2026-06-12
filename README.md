# WordPal

WordPal 是一个面向作品集展示的移动端背单词应用原型。它保留真实可用的学习、复习、词库、打卡、统计和成就体验，同时用轻量的 HTML/CSS/JavaScript 与 Capacitor 打包成 Android App。

项目重点不是上线运营，而是展示一个完整、顺滑、视觉完成度较高的移动学习产品：手机上可以直接使用，本地数据通过 `localStorage` 保存，不需要登录或后端服务。

## 功能亮点

- 首页：每日一句视觉卡片、今日进度、连续打卡、迷你日历、推荐词书。
- 学习：真实词库切换、卡片翻转、认识/不认识反馈、卡片平移动效。
- 复习：基于间隔记忆的复习队列、认识/模糊/不认识反馈、统一提示反馈。
- 我的：学习统计、词汇量增长图、遗忘曲线参考图、成就徽章。
- Android：Capacitor 打包，包含原生 TTS 插件，用于手机端单词发音。
- 宣传动画：包含独立 HTML 产品动画与 Remotion 视频工程。

## 技术栈

- Web：原生 HTML、CSS、JavaScript
- App：Capacitor Android
- 动画视频：Remotion、React、Three.js
- 本地存储：`localStorage`
- 开发环境：Node.js 20+

## 快速开始

```powershell
npm install
npm run check
npm run serve
```

启动后打开：

```text
http://127.0.0.1:4173/
```

也可以直接打开：

```text
src/index.html
```

## Android 打包

```powershell
npm run android:sync
npm run android:build
```

Debug APK 输出位置：

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

模拟器相关命令：

```powershell
npm run emulator:start
npm run emulator:install
npm run emulator:screenshot
```

更详细的 Android 说明见 `docs/android-build.md`。

## 宣传动画

HTML 动画预览：

```text
promo/wordpal-product-animation.html
```

Remotion 预览与导出：

```powershell
npm run promo:studio
npm run promo:render
```

已导出的演示文件位于：

```text
promo/export/wordpal-cyber-promo.mp4
promo/export/wordpal-product-animation.mp4
```

## 项目结构

```text
src/              Web App 主体
android/          Capacitor Android 工程
scripts/          检查、打包、模拟器和渲染脚本
docs/             需求、设计、技术与 Android 文档
promo/            产品宣传动画与导出预览
remotion/         Remotion 视频工程
public/audio/     App 与动画使用的音频素材
```

## 说明

这是作品集项目，当前版本默认使用本地数据和本地存储。仓库未附加开源许可证，默认保留所有权利。
