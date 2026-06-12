# Android 打包与模拟器测试

WordPal 使用 Capacitor 将 `src/index.html` 打包为 Android App。当前目标是作品集演示版：保留 Web UI、继续使用 `localStorage`、不接登录、不接后端。

## 当前状态

已完成：

- 已接入 Capacitor Android。
- Android 工程已生成在 `android/`。
- Web 资源会从 `src/` 同步到 Android 工程。
- App 已锁定竖屏。
- App 名称为 `WordPal`。
- 包名为 `com.eason.wordpal`。
- 已配置主题色、状态栏、导航栏、启动页和基础图标资源。
- 真机 WebView 中会铺满屏幕，不再显示浏览器预览用的外层手机壳比例。
- 当前机器已安装 Android Studio、Android SDK Platform 36、Build Tools 35/36、Android Emulator。
- 已创建模拟器 `WordPal_API36`。
- 已成功生成并安装 debug APK 到模拟器。

## 常用命令

```powershell
npm.cmd run check
npm.cmd run android:sync
npm.cmd run android:build
```

调试 APK 输出位置：

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## 模拟器测试

启动模拟器：

```powershell
npm.cmd run emulator:start
```

构建、安装并启动 App：

```powershell
npm.cmd run android:sync
npm.cmd run android:build
npm.cmd run emulator:install
```

截取当前模拟器画面：

```powershell
npm.cmd run emulator:screenshot
```

调高模拟器媒体音量：

```powershell
npm.cmd run emulator:volume
```

截图输出位置：

```text
dev-logs/emulator-wordpal.png
```

## 构建环境

当前构建使用：

- JDK：`C:\Program Files\Android\Android Studio\jbr`
- Android SDK：`C:\Users\Administrator\AppData\Local\Android\Sdk`
- SDK 路径文件：`android/local.properties`
- 模拟器：`WordPal_API36`

如果 Gradle Wrapper 下载不稳定，可以继续使用本项目中的 `npm.cmd run android:build`。这个脚本会优先调用本地解压的 Gradle：

```text
.gradle-dist/gradle-8.14.3/bin/gradle.bat
```

## 开发流程

修改 `src/index.html` 后执行：

```powershell
npm.cmd run android:sync
npm.cmd run android:build
npm.cmd run emulator:install
```

真机只需要做阶段性验收；日常调试优先用模拟器。
