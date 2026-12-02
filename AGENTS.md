# 教材アプリ共通保守規約 v1.0（GitHub不要）

このファイルは引継ぎパッケージの source/ に同梱される。先生の手元にある最新版の source/ を正本とし、以前のチャットや公開サイトのコードを正本としない。GitHub・外部アカウントは不要。先生が希望した場合のみ外部サーバーやバージョン管理を導入する。

- 毎回 README.md、AGENTS.md、docs/MAINTENANCE.md、対象ファイルを読み、現在版・目的・変更範囲を確認。原本、ID、保存キーを保護する。
- 先生が教材内容、正答、出典・配布許諾、公開範囲を判断する。推定補完は明示し承認を得る。個人情報、認証情報、学生の成績個票は配布物に含めない。
- source/ を編集し、app/ の生成済みHTMLだけを直接編集しない。作業前ZIPを別保存し、変更前後の差分と検査結果を記録。新しい版は tools/build-teacher-package.cjs で dist/teacher-delivery/ を生成し、app/、説明TXT、ChatGPT引継ぎパッケージ.zip、オンライン版QR.png をまとめて返す。公開先変更時は docs/ONLINE_URL.txt と説明TXTを同期する。内側ZIPには AI_START.txt を必ず含める。
- 問題IDは固定、正答は0始まり、原本番号・参照ページを保持する。IDを再利用しない。問題の意味が変わる改訂では履歴互換性を検討する。
- PDF原本は変更前SHA-256・ページ数・版を記録。原本・レンダー・本文抽出・参照先・オフライン埋込を同期する。
- 構文、問題と原本の整合性、PC/スマホ、通信なしの単一HTML、保存・再開、PDF閲覧・保存・教科書参照の回帰を検証。未実行や不合格をPASSと報告しない。
- 先生の承認後に配布する。サーバーへ掲載する際は app/ のみをアップロードし、source/ や引継ぎ資料を公開しない。外部公開の権利確認を行う。
- 「c」は安全な次の実作業。「ok」は直前の承認対象の実行。利用可能な実行環境の範囲で進め、必要な権限や不足ツールは明示する。

## バイナリ登録の自動化（binreg, 2026-12-02）

画像・WebP・動画・音源・GLB・VRM・Blender/VRoid原本・ZIP等は、全AI共通の [binreg](https://github.com/celticmusic-nagoya/the-windbound-oath/blob/main/docs/agents/skills/binary-registration/SKILL.md) で登録する。`twoput.py probe --write-test` で実行環境を実測し、認証済みGit → Git Data API → 分割inbox（`binreg` Actionが組立・SHA-256照合）→ Release（95MiB超）の順に自動選択する。ユーザーへの手動アップロード依頼は、全経路が使えないことをprobe結果で示した場合の最終手段。公開リポジトリには承認済み素材（approval_ref・権利記載必須）のみ。未承認・非公開・編集原本は非公開リポジトリへ。作業ブランチ・レシート（`.binreg/receipts/`）・QA・PRを経由し、自動マージは承認済み・QA合格・登録ファイルのみのPRに限る。認証情報の露出、権限拡張、追加課金（Git LFS含む）は禁止。本リポジトリ固有の承認・公開ルールが優先する。
