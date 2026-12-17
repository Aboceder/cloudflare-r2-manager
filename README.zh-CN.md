# Cloudflare R2

[English](./README.md) | 简体中文

一个用于管理 Cloudflare R2 存储桶文件的 [Raycast](https://www.raycast.com/) 扩展：以带图片预览的网格浏览对象，上传本地文件或剪贴板图片，复制公开或预签名 URL，并删除对象。

## 功能

- **网格视图**：5 列布局，显示图片缩略图与文件大小，自带搜索栏。
- **上传文件**：在网格中一次选择一个或多个本地文件上传（`⌘ + U`）。
- **从剪贴板上传**：一条命令即可上传剪贴板中的图片并复制其 URL。
- **预览**：用公开 URL 或预签名 URL 在浏览器中打开文件。
- **复制链接**：优先复制公开 URL；未配置公开域名时复制预签名 URL（`⌘ + C`）。
- **删除**：确认后删除对象（`⌘ + Backspace`）。
- **安全命名**：上传对象保存为 `<uuid><扩展名>`，URL 不可被猜测。
- **最新优先**：对象按最后修改时间倒序排列。

## 配置

在 Raycast 的扩展设置中填写以下偏好项：

| 偏好项 | 必填 | 说明 |
| --- | --- | --- |
| Account ID | 是 | Cloudflare Account ID |
| Access Key ID | 是 | R2 API 令牌的 Access Key ID |
| Secret Access Key | 是 | R2 API 令牌的 Secret Access Key |
| Bucket Name | 是 | 目标 R2 存储桶 |
| Public Domain | 否 | 公开访问域名，用于生成直接 URL，例如 `https://assets.example.com` |

### 获取 R2 API 令牌

1. 打开 [Cloudflare 控制台](https://dash.cloudflare.com)，进入 **R2 Object Storage → Overview**。
2. 点击 **Manage R2 API Tokens**。
3. 为你的存储桶创建具有对象读写权限的令牌。
4. 将 **Access Key ID** 和 **Secret Access Key** 填入扩展设置。

## 命令

### Cloudflare R2 Manager（`view`）

浏览并管理已配置存储桶中的对象。

| 快捷键 | 作用 |
| --- | --- |
| `Enter` | 在浏览器中预览选中的对象 |
| `⌘ + C` | 复制对象的 URL |
| `⌘ + U` | 上传文件 |
| `⌘ + Backspace` | 删除选中的对象 |

### Upload from Clipboard（`no-view`）

读取剪贴板中当前的图片，上传到存储桶，复制生成的 URL，并播放 Raycast 彩带效果。

## 说明

- 上传对象使用 UUID 加原文件扩展名命名，例如 `3f2c...e1.png`。
- 剪贴板上传支持的图片格式：PNG、JPG、JPEG、GIF、WebP、SVG、ICO、BMP。
- `Content-Type` 根据文件扩展名推断，未知类型回退为 `application/octet-stream`。
- 未设置 **Public Domain** 时，预览与复制的链接为有效期 1 小时的预签名 URL。
- 公开 URL 按 `<Public Domain>/<key>` 拼接，并会去掉域名末尾多余的斜杠。

## 开发

需要安装 Raycast 与 Node.js。

```bash
npm install
npm run dev        # 在 Raycast 开发模式下运行（ray develop）
npm run build      # 构建扩展
npm run lint       # 使用 Raycast ESLint 配置检查
npm run fix-lint   # 自动修复 lint 问题
npm run publish    # 使用 @raycast/api 发布
```

## 项目结构

```
package.json              扩展清单：命令、偏好项、关键词
assets/Cloudflare.png     扩展图标
metadata/                 商店截图
src/
  index.tsx               网格命令：列表、上传表单、预览、复制、删除
  upload-clipboard.tsx    无视图命令：上传剪贴板图片
  lib/r2-client.ts        S3 兼容的 R2 客户端：列表、上传、删除、预签名、UUID 命名
CHANGELOG.md              Raycast 扩展更新日志
```

R2 客户端使用 `@aws-sdk/client-s3`，端点 `https://<Account ID>.r2.cloudflarestorage.com`，区域 `auto`。

## 许可证

[MIT](./LICENSE)
