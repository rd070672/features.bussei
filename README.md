# Bussei Features

[特集一覧](https://features.bussei.jp/) ／ [English](https://features.bussei.jp/en/)

物質と社会のつながりをデータと図解で読み解く特集です。6分野38件のうち、元素資源を扱う5本を日英で公開。原表の取得先、再計算手順、対象範囲は [SOURCES.md](SOURCES.md) を参照してください。

- [企画原簿](plan.json) の各行は題名案、図表案、公開済みの場合のみ第3項に記事のパスを持ちます。英語の対応表は [en.json](en.json) です。
- [執筆・検証手順](AGENTS.md) に従い、数値と主張の出典を明示してください。原典と比較条件を確認した記事だけを公開します。
- Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行します。パッケージのインストールは不要です。生成される dist/ が公開対象です。
- 共通ヘッダーとフッターは shared/ja.html、shared/en.html、共通スタイルは shared/brand.css にあります。
- main ブランチへの push で GitHub Actions がビルドとテストを行い、GitHub Pages に配信します。
