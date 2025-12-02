/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Account ID - Cloudflare Account ID */
  "accountId": string,
  /** Access Key ID - R2 API Token Access Key ID */
  "accessKeyId": string,
  /** Secret Access Key - R2 API Token Secret Access Key */
  "secretAccessKey": string,
  /** Bucket Name - R2 bucket name */
  "bucketName": string,
  /** Public Domain - Public access domain (e.g. https://assets.example.com) for preview URLs */
  "publicDomain"?: string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `index` command */
  export type Index = ExtensionPreferences & {}
  /** Preferences accessible in the `upload-clipboard` command */
  export type UploadClipboard = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `index` command */
  export type Index = {}
  /** Arguments passed to the `upload-clipboard` command */
  export type UploadClipboard = {}
}

