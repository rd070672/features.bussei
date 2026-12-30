# Bussei Features

[特集一覧](https://features.bussei.jp/) ／ [English](https://features.bussei.jp/en/)

総合トップから、日英それぞれの目次を選べます。原表の取得先、再計算手順、対象範囲は [SOURCES.md](SOURCES.md) を参照してください。

- [特集1　データで読む材料科学](https://features.bussei.jp/materials/) は6分野38本。[英語版](https://features.bussei.jp/en/materials/)ともに従来の記事URLと番号を維持します。従来のサイト直下の分野別ハッシュは特集1の同じ分野へ引き継ぎます。
- [特集2　ノーベル賞と材料科学](https://features.bussei.jp/nobel-materials/) は4章12テーマの目次です。[英語版](https://features.bussei.jp/en/nobel-materials/)も共通の [章とテーマの原簿](nobel-plan.json) を使います。N05は特集1の第13回を参照し、他の11テーマは準備中です。題名のリンクは公開済みの本文だけに設け、受賞年からは公式の授賞理由に移動できます。
- 特集2の調査方針は [企画書](NOBEL_PLAN.md) にあります。受賞年の対応を変更したら、同書の手順で [調査台帳](editorial/nobel-1901-2026.csv) を再生成して照合してください。
- [特集1の企画原簿](plan.json) の各行は題名案、図表案、公開済みの場合のみ第3項に記事のパスを持ちます。公開番号は build.mjs の order で固定し、新規記事は末尾に加えます。英語の対応表は [en.json](en.json) です。
- [執筆・検証手順](AGENTS.md) に従い、数値と主張の出典を明示してください。原典と比較条件を確認した記事だけを公開します。
- Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行します。パッケージのインストールは不要です。生成される dist/ が公開対象です。
- 記事の追加時やタイトル・図案の変更時は、Playwright と Microsoft Edge を使える環境で `node build.mjs --prepare-cards`、`node scripts/cards.cjs` を実行し、日英の共有用画像を cards/ に保存します。その後、通常のビルドとテストを行います。公開ビルドは保存済み画像を使用します。
- 共通ヘッダーとフッターは shared/ja.html、shared/en.html、共通スタイルは shared/brand.css にあります。
- main ブランチへの push で GitHub Actions がビルドとテストを行い、GitHub Pages に配信します。
