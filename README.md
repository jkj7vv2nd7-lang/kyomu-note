# KyomuNote ― デジタル教務手帳

中学校・高校の先生向けのデジタル教務手帳です。週案・名簿・座席表・出欠・提出物・成績・所見づくりなどを、1つのアプリで扱えます。データは端末の中だけに保存され、外部へ送信されません（AI支援を使う場合も、送信先は自分のPCのOllamaだけです）。

## ブラウザ版

https://jkj7vv2nd7-lang.github.io/kyomu-note/

## デスクトップ版（Windows / Mac / Linux）

[Releases](https://github.com/jkj7vv2nd7-lang/kyomu-note/releases/latest) からダウンロードできます。インストール後はオフラインで使えます。

- Windows：`windows-setup.exe`（インストール版）または `windows-portable.exe`（インストール不要）
- Mac（Appleシリコン）：`arm64.dmg`／Mac（Intel）：`x64.dmg`
- Linux：`.AppImage` または `.deb`

コード署名をしていないため、初回起動時に警告が出ます。Windowsは「詳細情報」→「実行」、Macは一度開こうとした後「システム設定」→「プライバシーとセキュリティ」→「このまま開く」で開けます。

ブラウザ版とのデータの受け渡しは、暗号化バックアップ（.kyomuenc）の書き出し・読み込みで行います。自動では引き継がれません。

開発：`npm ci` の後、`npm start`（起動）/ `npm run dist`（ビルド）
