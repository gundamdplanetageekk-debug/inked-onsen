# Changelog

## 2026-11-28
- 初版公開：トップ＋エリア別9ページ（33施設）
- Gumroad枠の根拠のない件数表記（300+）を削除

## 2026-11-28 (2)
- ガイド記事3本を追加（貸切風呂の使い方／タトゥー隠しシール／初めての温泉マナー）
- Gumroad枠を非表示（config.js の SHOW_GUMROAD=false。商品ができたら true に）

## 2026-11-30（週次レビュー #1）
- **検証（8件）**: hoheikyo, takinoya, yata, irifune, solaniwa, konansou, fuji-lake-hotel, ubuya
  - hoheikyo: 営業中・タトゥーOK（公式記載なし、利用者報告多数）。URLを https://hoheikyo.co.jp/ に修正
  - takinoya: 公式URL追加（登別観光協会掲載）。共用浴場のタトゥー方針は非公開 → "confirm at the desk"
  - yata: 正式名「ふれ愛温泉 矢田」に修正。公式方針なし・根拠は非公式のみ → "confirm at the desk"
  - irifune: 住所（浪速区桜川2-14-19）が別施設（ヘルシー温泉タテバ）だったため、入船温泉（西成区萩之茶屋1-6-3）に修正 + "confirm at the desk"
  - solaniwa: 公式FAQに合わせ「館内販売シールで完全に隠せばOK（枚数制限なし）」に更新。Spa Worldはシール含め不可（公式PDF）
  - konansou: 公式URL追加、貸切風呂3室（宿泊者）、メンテ休館日を記載、"confirm at the desk"
  - fuji-lake-hotel: 公式URL追加、貸切風呂2つ（当日フロント予約）、"confirm at the desk"
  - ubuya: 公式Q&Aに合わせ「大浴場は原則不可、10×10cmシール2枚で隠れる小さいものは要相談」に更新
- **追加（4件）**: Onsen Ryokan Yuen Sapporo（札幌・シールOK）, Healthy Onsen Tateba（大阪）, Utopia Shiratama Onsen（大阪）, Yoshinoike Onsen（富士吉田）
- **削除**: なし
- **ガイド追加**: Sento vs Onsen vs Super Sento: What's the Difference?（/guides/sento-vs-onsen-vs-super-sento/）
- **ページ改善**: Sapporo/Noboribetsu（定山渓の注意点、アクセス詳細、FAQ追加）。Osakaは施設変更に合わせて本文・FAQ更新（銭湯料金FAQ追加）
- **主な情報源**: hoheikyo.co.jp, noboribetsu-spa.jp, jozankei.jp, visit-hokkaido.jp, solaniwa.com/en-us/faq/, spaworld.co.jp（tebiki.pdf）, ubuya.co.jp/qa/, konansou.com, fujilake.co.jp, uds-hotels.com/en/yuen/sapporo/qa, tateba.com/faq/, utopia-shiratama.com, yamanashi-kankou.jp, 1010.or.jp（東京都入浴料金¥600, 2026/8/1〜）, pref.osaka.lg.jp（大阪府¥600）, tattoo-ja.com, ja.tattoo-go.in
- **次回の検証候補（未検証の古い順）**: tokyo 5件, hakone 4件, kyoto 4件, takayama 4件, hakuba 3件, beppu 5件

## 2026-12-02（週次レビュー #2）
- **検証（9件）**: daikokuyu-sumida, kairyoyu, konparuyu, hasunuma, kotobukiyu, hakone-yuryo, tenzan, gora-kansuiro, hakone-suimeisou
  - hakone-yuryo: 公式サイトで「2025年4月1日よりタトゥーによる入浴制限を撤廃」→ type を private_onsen → fully_allowed に変更、公式URL追加、貸切は最低2時間に修正
  - hakone-suimeisou: 「タトゥーOK」は誤り。貸切露天はOK、大浴場は自前の防水シールで隠す必要あり（japanese-onsen.com, 2026/10）→ type を private_onsen に変更
  - gora-kansuiro: 根拠が1件のみ・共用浴場への言及なし → 表現を弱め「予約時に確認」
  - tenzan: 営業中（12/7–11メンテ休館）。公式URL追加。全身刺青・団体は不可（箱根町観光協会）を追記
  - hasunuma: 公式URL追加、最寄りを蓮沼駅（東急池上線）に修正。「黒湯」「英語案内」は未確認のため削除
  - daikokuyu: 「屋上風」→地上の大露天風呂、営業は翌朝まで（火曜定休）に修正
  - kairyoyu / konparuyu / kotobukiyu: 公式のタトゥー記載なし（メディア報道ベース）を明記。kotobukiyuの「Welcome! Sento認定」「毎日薬湯」は未確認のため削除
- **追加（4件）**: Kaneyoshi Ryokan（大阪・公式FAQでOK）, Shirouma-so（白馬・公式英語ページでTattoo Friendly）, Hotel Sierra Resort Hakuba（白馬・片手で隠れる程度OK／貸切あり）, Hotel Koryu（河口湖・二次情報2件、要確認）
- **削除**: なし
- **ガイド追加**: Onsen Safety: Health Precautions, Pregnancy and Medical Conditions（/guides/onsen-health-safety-precautions/）
- **ページ改善**: Hakuba（八方の湯の料金・アクセス・決済、アルカリ泉の注意、しろうま荘、FAQ 2件追加）。Hakone（湯寮の制限撤廃を反映）
- **config**: LAST_VERIFIED → December 2026
- **Growth（docs/IDEAS.md）**: 東京・大阪・京都・白馬・札幌のエリアページに「Where to stay nearby」（Tattoo-Friendly Stays 都市ページへのリンク）を追加。新アイデア2件を追記
- **主な情報源**: hakoneyuryo.jp/english, hakonetrip.odakyu-global.com, tenzan.jp, kanagawa-kankou.or.jp, hakone-japan.com, japanese-onsen.com, hasunuma-onsen.com, kairyou-yu.com, 1010.or.jp, timeout.jp, livejapan.com, metropolisjapan.com, onsen.nifty.com, news.allabout.co.jp, kaneyosi.jp/faq, shiroumaso.com/english/spring.php, gltjp.com/ja/directory/item/18316/, japanryokanguide.com, tattoofriendlyonsen.com, env.go.jp（press/17653, 900492872.pdf）, pref.hokkaido.lg.jp, pref.mie.lg.jp
- **次回の検証候補（未検証の古い順）**: kyoto 4件, takayama 4件, hakuba 3件（既存）, beppu 5件, その後 hokkaido/osaka/fuji の前回検証分
