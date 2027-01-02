# Bussei Features

[特集一覧](https://features.bussei.jp/) ／ [English](https://features.bussei.jp/en/)

総合トップから、日英それぞれの目次を選べます。原表の取得先、再計算手順、対象範囲は [SOURCES.md](SOURCES.md) を参照してください。

第4回 [身近な製品の材料科学](https://features.bussei.jp/products/) は[序章　牛乳パックはなぜ片側だけ開けやすいのか](https://features.bussei.jp/products/introduction/) と第1章 [書く、消す。線はどこへ行くのか](https://features.bussei.jp/products/writing/) と第2章 [台所でたどる熱の通り道](https://features.bussei.jp/products/kitchen/) を章ごとに公開しています。[第3章](https://features.bussei.jp/products/#movement)・[第4章](https://features.bussei.jp/products/#surfaces)・[第5章](https://features.bussei.jp/products/#smartphone) は各3題を独立した日英の記事として公開。各記事の本文、図、出典は [products](products/) に、スマホの図表は [phone-figures.mjs](phone-figures.mjs) に、計算式は [product-models.mjs](product-models.mjs) にあります。

第5回 [AIは新材料を発見できるのか](https://features.bussei.jp/ai-discovery/) は[序章　新しい結晶構造と、新しい材料は同じか](https://features.bussei.jp/ai-discovery/introduction/)、第6回 [日本の産業を支える材料技術](https://features.bussei.jp/industry/) は[序章　試作で得た性能を、量産でどうそろえるのか](https://features.bussei.jp/industry/introduction/)を公開しています。第5回は全4章、第6回は全6章で、各章3本を日英で公開しています。第5回は[何を学習したのか](https://features.bussei.jp/ai-discovery/#data)、[候補をどう選ぶのか](https://features.bussei.jp/ai-discovery/#prediction)、[狙った結晶ができたか](https://features.bussei.jp/ai-discovery/#synthesis)、[何をもって発見とするか](https://features.bussei.jp/ai-discovery/#evidence)、第6回は[鉄鋼と自動車](https://features.bussei.jp/industry/#steel)、[半導体と加工材料](https://features.bussei.jp/industry/#chips)、[電子部品とセラミックス](https://features.bussei.jp/industry/#ceramics)、[炭素繊維と航空機](https://features.bussei.jp/industry/#composites)、[車載電池と電極製造](https://features.bussei.jp/industry/#batteries)、[超硬工具と精密加工](https://features.bussei.jp/industry/#cutting)です。回別の目次と掲載日は [preview-plan.json](preview-plan.json)、日英の本文と書誌情報は [introductions](introductions/)、共通のレイアウトは [introduction.mjs](introduction.mjs) で管理します。各論の数式・図表は [chapter-paper.mjs](chapter-paper.mjs)、模式図は [chapter-diagrams.mjs](chapter-diagrams.mjs)、操作図の計算は [chapter-models.mjs](chapter-models.mjs) にあります。

本文の引用は文末記号の直前に上付きで置き、本文と番号、番号同士の間に空白や横の余白を入れません。日英とも独立した式の右端には半角括弧付きの番号だけを表示します。

記事の表紙と出典欄は [article-parts.mjs](article-parts.mjs) の `coverCopy`、`sourceSection`、`sourceCheck` を使います。冒頭案内は `publication.mjs`、文献の採番は `references.mjs` が担当します。折り返しと本文・出典欄の余白は `article.css`、冒頭案内の装飾は `publication.css` に集約します。特集別CSSには配色・写真・図表固有の指定だけを置きます。

日本語の本文見出し・図題・要旨・案内文・出典欄は画面幅で自然に折り返します。表紙の題名だけは [title-breaks.json](title-breaks.json) に登録した題名の `|` を改行候補に変換します。題名の全文が一致した場合だけ有効で、強制改行はしません。個別指定は依頼があるときに限ります。

各記事の「この記事でわかること」は [learn.json](learn.json) に公開パスごとに登録します。3項目は各1文とし、その文だけで対象と結果や検証方法が分かるように書きます。仮説や試算には前提を添えます。各行はリンク先ID、日本語1文（空白を除き、スマートフォンで1行なら18字以下、2行なら26〜36字）、対応する英語1文の順です。公開前に日英で移動先と説明が一致することを確認します。数式と添字には記号を使い、変数の意味や単位は式の前後で説明します。第4回は [product-equations.mjs](product-equations.mjs) の数式を日英で共有します。

既刊の /discovery/ は従来のURLを維持します。

- [金属資源の科学](https://features.bussei.jp/metals/) は独立した[序章「元素資源の世界地図」](https://features.bussei.jp/metals/atlas/)と4章16本。序章と全4章16本を公開（計17本）。[章の原簿](mineral-plan.json)、[編集計画](editorial/mineral-resources-plan.md)、[図と式の出典](SOURCES.md#source-atlas)で管理する。旧版の銅の3記事は [copper-archive.json](copper-archive.json) で管理し、日英の公開ページ、検索、サイトマップには含めません。
- 過去の特集 [数字で読む物質・材料研究](https://features.bussei.jp/materials/) は[英語版](https://features.bussei.jp/en/materials/)と共通の章立てです。見出しにだけ章番号を付け、記事名には枝番号を付けません。旧目次 `/metals/#library` と分野・記事別のアンカーを引き継ぎます。旧 `/materials/#ore` など金属資源の章へのリンクは `/metals/` の同じ章に移動します。内部キーは `numbers` がこの目次、`materials` が金属資源の科学です。
- [物質の常識を変えた発見](https://features.bussei.jp/nobel/) は[序章「論文発表からノーベル賞までの時間」](https://features.bussei.jp/nobel/introduction/)と4章12テーマで構成しています。[英語版](https://features.bussei.jp/en/nobel/)も共通の [章とテーマの原簿](nobel-plan.json) を使います。第1章は[青色LED](https://features.bussei.jp/nobel/blue-led/)、[リチウムイオン電池](https://features.bussei.jp/nobel/lithium-ion-voltage/)、[巨大磁気抵抗](https://features.bussei.jp/nobel/giant-magnetoresistance/)の3本です。第2章は[半導体の接合からヘテロ構造へ](https://features.bussei.jp/nobel/semiconductor-heterostructures/)、[量子トンネル効果](https://features.bussei.jp/nobel/quantum-tunneling/)、[銅酸化物の超伝導](https://features.bussei.jp/nobel/cuprate-superconductivity/)です。量子トンネル効果はこの特集にだけ収録します。第3章は[フラーレンとグラフェン](https://features.bussei.jp/nobel/carbon-cages-and-sheets/)、[導電性高分子](https://features.bussei.jp/nobel/conducting-polymers/)、[金属有機構造体](https://features.bussei.jp/nobel/mof-adsorption/)です。第4章は[準結晶](https://features.bussei.jp/nobel/crystals-and-quasicrystals/)、[顕微鏡で見る原子](https://features.bussei.jp/nobel/imaging-atoms/)、[量子ドット](https://features.bussei.jp/nobel/quantum-dot-colour/)です。序章を含む全13本を日英で公開しています。題名のリンクは公開済みの本文だけに設け、受賞年からは公式の授賞理由に移動できます。
- 物質の常識を変えた発見の調査方針は [企画書](NOBEL_PLAN.md) にあります。受賞年の対応を変更したら、同書の手順で [調査台帳](editorial/nobel-1901-2026.csv) を再生成して照合してください。
- [未来の技術を阻む材料の壁](https://features.bussei.jp/future/) は[序章「核融合炉から金星まで、材料は何に耐えるのか」](https://features.bussei.jp/future/introduction/)と4章12テーマ。[英語版](https://features.bussei.jp/en/future/introduction/)、[企画と調査資料](editorial/future-plan.md)、[換算方法と利用条件](SOURCES.md#source-future-introduction)も参照してください。
- [数字で読む物質・材料研究の企画原簿](plan.json) は章ID、章名、章の導入文、記事ごとの題名・図表案・記事IDの順です。[英語の対応表](en.json)、[キーワード](keywords.mjs)、[経路](routes.mjs) と照合します。章・記事の総数は紹介文や戻りリンクに書きません。
- トップの全記事一覧、記事内の章目次、前後リンクは同じ章順です。旧 #article-atlas、#article-nobel は各特集に転送します。銅の計算例（旧版）は独立した欄にまとめます。
- 新規記事 [銅精鉱](editorial/ore-to-port.md) と [中空光ファイバー](editorial/light-loss.md) の本文は同名の JSON、図表・出典の対応は同名の mjs、計算は [numbers-models.mjs](numbers-models.mjs) を参照。全記事一覧と配信用データは [publication.mjs](publication.mjs) が生成します。
- 各分野の改稿状況と本文の分量、確認した材料・技術を[改稿記録](editorial/materials-review.md)にまとめています。
- 執筆前に [共通執筆要綱](editorial/writing-guide.md) と [執筆・検証手順](AGENTS.md) を読み、章内の一題ごとに [原稿設計票](editorial/article-brief.md) を使います。原典と比較条件を確認した記事だけを公開します。
- Node.js 24 で `node build.mjs`、`node --test tests/*.test.mjs` を実行します。パッケージのインストールは不要です。生成される dist/ が公開対象です。
- 記事の追加時やタイトル・図案の変更時は、Playwright と Microsoft Edge を使える環境で `node build.mjs --prepare-cards`、`node scripts/cards.cjs` を実行し、日英の共有用画像を cards/ に保存します。その後、通常のビルドとテストを行います。公開ビルドは保存済み画像を使用します。
- [公開パス](routes.mjs) は日英共通です。旧目次と金属資源の旧記事からは新しいURLへ転送します。旧記事と重なる /nobel/ は目次を表示し、図の条件や旧記事の節が指定された場合は量子トンネルの記事へ転送します。
- 共通ヘッダーとフッターは shared/ja.html、shared/en.html、共通スタイルは shared/brand.css にあります。
- main ブランチへの push で GitHub Actions がビルドとテストを行い、GitHub Pages に配信します。
