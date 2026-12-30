# 特集 第3回　未来の技術を阻む材料の壁

[日本語](https://features.bussei.jp/future/) ／ [English](https://features.bussei.jp/en/future/)

第1特集は供給と循環、第2特集は発見を支えた実験を扱った。今回は、発電・蓄電と輸送・計算・宇宙探査の各分野で、実験室から実機に移すと何が変わるかを追う。表紙は[核融合実験装置WESTの内部](https://commons.wikimedia.org/wiki/File:Int%C3%A9rieur_Tokamak_WEST.jpg)（2018年、Christophe Roux / IRFM、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。2026年12月31日にWikimedia Commonsの1280 px版を取得。表示時にトリミングと色調調整を行う。序章で扱うITERとは異なる装置。

## 公開範囲

[序章](https://features.bussei.jp/future/introduction/)は[英語版](https://features.bussei.jp/en/future/introduction/)とともに独立記事とし、4章12テーマの目次から案内する。[資料と再計算](../SOURCES.md#source-future-introduction)を参照。調査項目・一次資料への入口は [future-plan.json](../future-plan.json) で管理する。各論の本文がそろうまでは「準備中」とし、テーマ名にリンクを張らない。熱、界面、劣化、損失は編集部の分類で、該当する課題は複数選べる。

## 序章の根拠と再計算（2026年12月31日確認）

- [QST、ITER Japan News 第116号](https://www.fusion.qst.go.jp/ITER/iter/ITER_Japan_News_116.html) の図4直後の本文および図5。2023年に合格した試作受熱部の直線部に限定した。10 MW/m²で5,000回。20 MW/m²では当初300回と追加700回の合計1,000回。図5の撮影時点は300回。湾曲部の試験は除外。[ITER資料1頁](https://www.iter.org/sites/default/files/media/a1_iter_divertor.pdf)で熱流束の範囲を照合。
- [Wu et al., Nature Electronics 8, 810–817 (2025)](https://doi.org/10.1038/s41928-025-01449-4) の要旨と図3。水を用いた試験チップの報告上限3,000 W/cm²と面積あたりのポンプ動力0.9 W/cm²。1 W/cm² = 0.01 MW/m²。30 ÷ 20 = 1.5。電力消費量や寿命の比較には使わない。
- [NASA Science、GEER試験の報告](https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/electronics-demonstrate-operability-in-simulated-venus-conditions/) の2016年4月試験の段落。460 ℃、93気圧、12トランジスタのSiCリング発振器。521時間で日程上の理由により終了。[NASA Glennの発表](https://www.nasa.gov/news-release/nasa-glenn-demonstrates-electronics-for-longer-venus-surface-missions/)と照合。故障時間や現在の最長記録として扱わない。
- 各資料の数値を引用して独自に棒グラフを作図した。元の図表、写真、論文本文、データファイルは転載・再配布しない。各論のリンクは調査の起点。各記事公開前に最新版、訂正、再利用条件を個別に確認する。

## 各論の編集方針

各論の冒頭で機器のどこに材料があるかを図示する。次に原著の実験と実機の条件を、面積、温度、負荷、時間、測定対象、故障判定で比較する。実測値と設計目標を区別し、条件が合わないときは達成率を出さない。最後に、追加で測れば候補材料の優劣を判定できる量を挙げる。費用・量産・運転制御が主因の場合も明記する。

第4章「極限環境で使う」は[オリオンの耐熱材](https://features.bussei.jp/future/orion/)、[月面の宇宙服](https://features.bussei.jp/future/moon/)、[金星の電子回路](https://features.bussei.jp/future/venus/)の順に掲載。序章と全12テーマを公開。数値と資料間の相違は [SOURCES.md](../SOURCES.md#source-future-orion) に記録。

第3章「計算を支える」は[チップ冷却](https://features.bussei.jp/future/cooling/)、[超伝導量子ビット](https://features.bussei.jp/future/quantum/)、[光変調器](https://features.bussei.jp/future/photonics/)の順に掲載。数値の出典と比較範囲は [SOURCES.md](../SOURCES.md#source-future-cooling) に記録。

第2章「エネルギーを蓄え、運ぶ」は[全固体電池](https://features.bussei.jp/future/solid-cell/)、[水素配管](https://features.bussei.jp/future/pipeline/)、[超電導送電](https://features.bussei.jp/future/cable/)の順に掲載。図表・計算例に用いた条件は [SOURCES.md](../SOURCES.md#source-future-solid-cell) に記録。

第1章「エネルギーをつくる」は2026年12月31日に[核融合](https://features.bussei.jp/future/fusion/)、[タンデム太陽電池](https://features.bussei.jp/future/tandem/)、[水電解](https://features.bussei.jp/future/electrolysis/)の順に掲載。各論は /future/ 以下に置き、旧特集と同名の資料キーには future- を付けて区別する。
