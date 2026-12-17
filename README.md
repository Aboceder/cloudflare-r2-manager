# Cloudflare R2

English | [简体中文](./README.zh-CN.md)

A [Raycast](https://www.raycast.com/) extension for managing files in a Cloudflare R2 bucket: browse objects in a grid with image previews, upload local files or clipboard images, copy public or presigned URLs, and delete objects.

## Features

- **Grid view**: 5-column layout with image thumbnails, file size subtitles, and built-in search.
- **Upload files**: Select one or more local files and upload them from the grid (`⌘ + U`).
- **Upload from clipboard**: One command uploads the image on your clipboard and copies its URL.
- **Preview**: Open the file in the browser using its public URL or a presigned URL.
- **Copy URL**: Copy the public URL, or a presigned URL when no public domain is set (`⌘ + C`).
- **Delete**: Remove objects after a confirmation prompt (`⌘ + Backspace`).
- **Safe object names**: Uploads are stored as `<uuid><ext>` so URLs cannot be guessed.
- **Newest first**: Objects are sorted by last-modified time, most recent first.

## Configuration

Configure the extension in Raycast's extension preferences:

| Preference | Required | Description |
| --- | --- | --- |
| Account ID | Yes | Cloudflare Account ID |
| Access Key ID | Yes | R2 API token Access Key ID |
| Secret Access Key | Yes | R2 API token Secret Access Key |
| Bucket Name | Yes | Target R2 bucket |
| Public Domain | No | Public access domain for direct URLs, e.g. `https://assets.example.com` |

### Getting an R2 API token

1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com) and go to **R2 Object Storage → Overview**.
2. Click **Manage R2 API Tokens**.
3. Create a token with object read and write permissions for your bucket.
4. Copy the **Access Key ID** and **Secret Access Key** into the extension preferences.

## Commands

### Cloudflare R2 Manager (`view`)

Browse and manage objects in the configured bucket.

| Shortcut | Action |
| --- | --- |
| `Enter` | Preview the selected object in the browser |
| `⌘ + C` | Copy the object's URL |
| `⌘ + U` | Upload files |
| `⌘ + Backspace` | Delete the selected object |

### Upload from Clipboard (`no-view`)

Reads the image currently on the clipboard, uploads it to the bucket, copies the resulting URL, and plays the Raycast confetti effect.

## Notes

- Uploads use a UUID plus the original file extension, for example `3f2c...e1.png`.
- Supported clipboard image formats: PNG, JPG, JPEG, GIF, WebP, SVG, ICO, BMP.
- `Content-Type` is inferred from the file extension; unknown types fall back to `application/octet-stream`.
- When **Public Domain** is not set, previews and copied URLs use presigned URLs valid for 1 hour.
- Public URLs are built as `<Public Domain>/<key>`, with any trailing slash on the domain trimmed.

## Development

Requires Raycast and Node.js.

```bash
npm install
npm run dev        # Run in Raycast development mode (ray develop)
npm run build      # Build the extension
npm run lint       # Lint with Raycast's ESLint config
npm run fix-lint   # Lint and auto-fix
npm run publish    # Publish with @raycast/api
```

## Project structure

```
package.json              Extension manifest: commands, preferences, keywords
assets/Cloudflare.png     Extension icon
metadata/                 Store screenshots
src/
  index.tsx               Grid command: list, upload form, preview, copy, delete
  upload-clipboard.tsx    No-view command: upload clipboard image
  lib/r2-client.ts        S3-compatible R2 client: list, put, delete, presign, UUID names
CHANGELOG.md              Raycast extension changelog
```

The R2 client uses `@aws-sdk/client-s3` with the bucket endpoint `https://<Account ID>.r2.cloudflarestorage.com` and region `auto`.

## License

[MIT](./LICENSE)
