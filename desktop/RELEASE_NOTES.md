KyomuNote のデスクトップ版です（Windows／Linux は x64、Mac は Apple シリコン・Intel 両対応）。

| OS | ダウンロードするファイル |
|---|---|
| Windows | `KyomuNote-4.0.0-windows-setup.exe`（インストール版）または `KyomuNote-4.0.0-windows-portable.exe`（インストール不要） |
| Mac（Apple シリコン） | `KyomuNote-4.0.0-mac-arm64.dmg` |
| Mac（Intel） | `KyomuNote-4.0.0-mac-x64.dmg` |
| Linux | `KyomuNote-4.0.0-linux-x86_64.AppImage` または `KyomuNote-4.0.0-linux-amd64.deb` |

### 初回起動時の警告
コード署名をしていないため、警告が出ます。
- Windows：「詳細情報」→「実行」
- Mac：一度開こうとした後、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」。「壊れているため開けません」と出る場合は、ターミナルで `xattr -cr "/Applications/KyomuNote.app"` を実行してから開いてください
- Linux（AppImage）：`chmod +x` で実行権限を付けてください。FUSE が無い環境では `--appimage-extract-and-run` で起動できます

### Web版からのデータ移行
データは自動では引き継がれません。Web版でバックアップ（.kyomuenc）を書き出し、デスクトップ版で読み込んでください。逆向きも同じです。

### 更新について
新しい版は上書きインストールしてください。データはそのまま残ります。アンインストールしてもデータは消えません。

### ブラウザ版
https://jkj7vv2nd7-lang.github.io/kyomu-note/
