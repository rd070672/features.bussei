# Bussei Features

[特集一覧](https://features.bussei.jp/) ／ [English](https://features.bussei.jp/en/)

物質と社会のつながりをデータと図解で読み解く特集です。全6分野38本を日英で公開。原表の取得先、再計算手順、対象範囲は [SOURCES.md](SOURCES.md) を参照してください。

- 次の連載は [材料から読むノーベル賞の企画書](NOBEL_PLAN.md) を参照してください。現段階では構想です。
- [企画原簿](plan.json) の各行は題名案、図表案、公開済みの場合のみ第3項に記事のパスを持ちます。公開番号は build.mjs の order で固定し、新規記事は末尾に加えます。英語の対応表は [en.json](en.json) です。
- [執筆・検証手順](AGENTS.md) に従い、数値と主張の出典を明示してください。原典と比較条件を確認した記事だけを公開します。
- Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行します。パッケージのインストールは不要です。生成される dist/ が公開対象です。
- 記事の追加時やタイトル・図案の変更時は、Playwright と Microsoft Edge を使える環境で `node build.mjs --prepare-cards`、`node scripts/cards.cjs` を実行し、日英の共有用画像を cards/ に保存します。その後、通常のビルドとテストを行います。公開ビルドは保存済み画像を使用します。
- 共通ヘッダーとフッターは shared/ja.html、shared/en.html、共通スタイルは shared/brand.css にあります。
- main ブランチへの push で GitHub Actions がビルドとテストを行い、GitHub Pages に配信します。
