# Bussei Features

[特集一覧](https://features.bussei.jp/) ／ [English](https://features.bussei.jp/en/)

総合トップから、日英それぞれの目次を選べます。原表の取得先、再計算手順、対象範囲は [SOURCES.md](SOURCES.md) を参照してください。

- [鉱物資源特集](https://features.bussei.jp/materials/) は資源・経済・環境・エネルギーの4章。各章の冒頭で銅を扱う。[章の原簿](mineral-plan.json) は既刊01の atlas を再利用し、新規3本を追加した。既刊を合わせて41本、日英両版を生成する。[次の12本の計画](editorial/mineral-resources-plan.md)と[検証記録](SOURCES.md)を参照。
- [材料データ記事一覧](https://features.bussei.jp/materials/#library) は6分野38本。[英語版](https://features.bussei.jp/en/materials/)ともに記事のURLを維持し、分野順に01〜38の通し番号を付けます。従来のサイト直下の分野別ハッシュは材料データ特集の同じ分野へ引き継ぎます。
- [ノーベル賞特集](https://features.bussei.jp/nobel-materials/) は4章12テーマの目次です。[英語版](https://features.bussei.jp/en/nobel-materials/)も共通の [章とテーマの原簿](nobel-plan.json) を使います。N05は材料データ特集の第26回を参照し、他の11テーマは準備中です。題名のリンクは公開済みの本文だけに設け、受賞年からは公式の授賞理由に移動できます。
- ノーベル賞特集の調査方針は [企画書](NOBEL_PLAN.md) にあります。受賞年の対応を変更したら、同書の手順で [調査台帳](editorial/nobel-1901-2026.csv) を再生成して照合してください。
- [材料データ特集の企画原簿](plan.json) の各行は題名案、図表案、公開済みの場合のみ第3項に記事のパスを持ちます。既刊の番号は plan.json の掲載順で統一します。銅の4本は左の一覧・前後リンク・右の目次を章構成に合わせます。分野別の範囲は01〜07、08〜14、15〜20、21〜26、27〜32、33〜38です。英語の対応表は [en.json](en.json) です。
- 各分野の改稿状況と本文の分量、確認した材料・技術を[改稿記録](editorial/materials-review.md)にまとめています。
- [執筆・検証手順](AGENTS.md) に従い、数値と主張の出典を明示してください。原典と比較条件を確認した記事だけを公開します。
- Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行します。パッケージのインストールは不要です。生成される dist/ が公開対象です。
- 記事の追加時やタイトル・図案の変更時は、Playwright と Microsoft Edge を使える環境で `node build.mjs --prepare-cards`、`node scripts/cards.cjs` を実行し、日英の共有用画像を cards/ に保存します。その後、通常のビルドとテストを行います。公開ビルドは保存済み画像を使用します。
- 共通ヘッダーとフッターは shared/ja.html、shared/en.html、共通スタイルは shared/brand.css にあります。
- main ブランチへの push で GitHub Actions がビルドとテストを行い、GitHub Pages に配信します。
