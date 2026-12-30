# Bussei Features

[特集一覧](https://features.bussei.jp/) ／ [English](https://features.bussei.jp/en/)

物質と社会のつながりをデータと図解で読み解く特集です。6分野38件の企画を準備中です。初回は「元素資源の世界地図」です。

- [企画原簿](plan.json) の各行は題名案と図表案です。英語の対応表は [en.json](en.json) です。
- [執筆・検証手順](AGENTS.md) に従い、数値と主張の出典を明示してください。原典と比較条件を確認した記事だけを公開します。
- Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行します。パッケージのインストールは不要です。生成される dist/ が公開対象です。
- 共通ヘッダーとフッターは shared/ja.html、shared/en.html、共通スタイルは shared/brand.css にあります。
- main ブランチへの push で GitHub Actions がビルドとテストを行い、GitHub Pages に配信します。
