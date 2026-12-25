# Changelog

## 2026-12-23（機能追加）
- 全69施設に個別ページ（/places/<id>/）と「方針の根拠」表示を追加。根拠は既存の説明文と過去の検証記録から分類（新しい現地・電話確認はしていない）
- 根拠が第三者情報だけの施設のバッジを「Fully allowed」→「Reportedly OK」、方針が見つからない施設（inariyu, takanoyu）を「Not confirmed」に変更
- SNS共有画像を追加、CSSをコンパイル済みファイルに変更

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

## 2026-12-07（週次レビュー #3）
- **検証（8件）**: funaoka, umeyu, hakusanyu, kurama, hirayu-no-mori, inariyu, takanoyu, takayama-ouan
  - kurama: 2021年に休業→2024年11月に新オーナーで日帰りスパとして再開。公式FAQで「タトゥー・刺青の方も入浴可」を確認。公式URL（kurama-spa.com）追加、「杉林」は未確認のため削除
  - funaoka: 公式URLを京都府浴場組合ページに変更（funaokaonsen.net は確認不能）。「1923年の建物」に修正。定休日は組合=火曜／一部ガイド=無休で食い違い → 「行く前に確認」
  - umeyu: 公式URL（ゆとなみ社）追加。早朝〜深夜2時、木曜定休、サウナ込み料金。タトゥーは公式記載なし → "confirm at the desk"
  - hakusanyu: 組合ページURL追加、土曜定休・設備を記載。公式方針なし → "confirm at the desk"
  - hirayu-no-mori: 公式URL追加、貸切風呂は日帰り12–15時の2室。公式方針なし → "confirm at the desk"
  - inariyu: 名称を「ゆうとぴあ稲荷湯」に修正、2026年5月リニューアル再開・火曜定休。タトゥーの根拠が見つからず → "confirm at the desk"（次回も根拠なしなら削除を検討）
  - takanoyu: 2022年にサウナ等増設、水曜定休。「老舗」は未確認のため削除。根拠なし → "confirm at the desk"（同上）
  - takayama-ouan: 貸切風呂は無料・先着順・30分（「有料貸切」は誤り）。グループ方針は大浴場タトゥー原則不可と明記、公式URL追加
- **追加（7件）**: Goko-yu 五香湯（京都・市観光案内所の一覧でタトゥーOK）, KAI Okuhida 界 奥飛騨（高山・星野リゾート公式FAQ）, KAI Hakone 界 箱根（箱根・同）, Shinsekai Radium Onsen 新世界ラジウム温泉（大阪・公式で歓迎）, Kamenoi Hotel Fuji 亀の井ホテル富士（富士・公式FAQでシールで隠せば可）, Grandome Fuji Oshino（富士・全棟専用温泉、公式Q&A）, Hotel Mahoroba ホテルまほろば（登別・ホテル自身の回答で大浴場不可→露天風呂付客室のみ）
- **削除**: なし
- **ガイド追加**: Tattoo-Friendly Onsen Day Trips from Tokyo（/guides/tattoo-friendly-onsen-day-trips-from-tokyo/）
- **ページ改善**: Kyoto（料金上限¥550・子ども無料事業・鞍馬温泉再開とアクセス・五香湯、FAQ 2件追加）。Takayama／Osaka の本文を新規施設に合わせて更新
- **Growth（docs/IDEAS.md）**: 東京発日帰りガイドで day-trip アイデアの東京分を実施。新アイデア2件追記
- **主な情報源**: 1010.kyoto, yutonamisha.com, kurama-spa.com, news.yahoo.co.jp（鞍馬温泉再開）, pref.kyoto.jp（入浴料金・子ども無料事業）, ja.kyoto.travel, global.kyoto.travel（Kyo Navi 銭湯一覧PDF 2026/8）, okuhida.or.jp, kankou-gifu.jp, prtimes.jp（稲荷湯）, dormy-hotels.com, hoshinoresorts.com（FAQ）, japlanease.com, radium.co.jp, kamenoi-hotels.com/fuji/faq/, glamping-oshino.com/qa/, jalan.net（まほろばQ&A）, snowmonkeyresorts.com
- **保留（根拠不一致）**: 第一滝本館（登別）, Fuji Marriott Lake Yamanaka, さがの温泉 天山の湯
- **次回の検証候補（未検証の古い順）**: hakuba 3件（happo-no-yu, mimizuku, nozawa-oyu）, beppu 5件, その後 hokkaido/osaka/fuji の初回検証分

## 2026-12-11（週次レビュー #4）
- **検証（8件）**: happo-no-yu, mimizuku, nozawa-oyu, takegawara, hyotan, tanoyu, yamashiroya, musouen
  - happo-no-yu / mimizuku: 運営会社の公式FAQ（日英）で「タトゥーのある方も利用可」を確認。公式URL・料金・時間を追記。2018年の観光庁多言語DBには「禁止」の記述があるが、現行の運営FAQを優先。mimizukuの「Snow Peak Land駅から徒歩」は誤りで、公式アクセス（JR白馬駅から徒歩約10分）に修正
  - nozawa-oyu: 観光協会の公式ページにタトゥー方針の記載なし → その旨を明記。公式URL追加
  - takegawara / hyotan / tanoyu / yamashiroya: 大分県公式観光サイトのタトゥー対応一覧に掲載を確認。takegawaraの「別府唯一の屋内砂湯」は削除。yamashiroyaの所在地は湯平温泉（由布市）に修正
  - musouen: 共用浴場の方針は未公開 → "confirm at the desk"
- **追加（7件）**: 永石温泉・不老泉・海門寺温泉・亀陽泉（別府市営、大分県公式一覧）, おびなたの湯・郷の湯（白馬、運営公式）, シャレーアイビー定山渓（公式FAQ、小さいものはシールで可）
- **削除**: なし
- **ガイド追加**: Winter Onsen in Japan: Snow Baths, Safety and Tattoo Tips（/guides/winter-onsen-snow-baths/）
- **ページ改善**: Beppu（市営温泉の料金・清掃時間・徒歩圏、掲載施設でも制限がある点、FAQ追加）。Hakuba（公式FAQ・料金・冬季貸切を反映）、Sapporo（シャレーアイビー追加）
- **Growth（docs/IDEAS.md）**: 季節ガイド（冬）を実施。新アイデア2件追記
- **主な情報源**: hakuba-happo-onsen.jp（inquiry, english/inquiry, dayuse）, nozawakanko.jp/hotspring/, oita-tourism.com/en/onsenStories/detail_67.html, city.beppu.oita.jp（市営温泉ページ）, hyotan-onsen.com/english/, chaletivy.com/jozankei/frequently-asked-questions/, jozankei.jp/en/hotel/charet-ivy/, caa.go.jp（caution_067）
- **次回の検証候補（未検証の古い順）**: hokkaido（hoheikyo, takinoya, yuen-sapporo は11/30確認分）, osaka・fujiの11/30確認分（solaniwa, irifune, yata, konansou, fuji-lake-hotel, ubuya）, 次いで 12/2確認の tokyo・hakone

## 2026-12-11（週次レビュー #4 追補：同日の別実行と統合）
- 同じ週次タスクが同日に並行して実行されていた。先に push された内容を正とし、重複（冬ガイド、おびなた・郷の湯・シャレーアイビー）は追加せず、差分のみ反映
- **追加検証**: solaniwa（公式FAQ・URL追加）, irifune（月曜休・二次情報）, yoshinoike（山梨県公式・URL追加）, yamashiroya（名称を Yunohira に、地図検索と公式URLを修正）
- **追加（1件）**: 黄金湯（東京・公式サイトで「タトゥーのある方もご入浴いただけます」）。今週の追加は計8件
- **次週の追加候補（根拠確認済み・今週は上限のため保留）**: 小杉湯（kosugiyu.co.jp/facility, experience-suginami.tokyo/?p=6826）, 鉄輪むし湯（city.beppu.oita.jp detail11, beppu-tourism.com）, 界 由布院（hoshinoresorts.com FAQ）, 定山渓 ゆらく草庵（dormy-hotels.com。グループのタトゥー方針は要再確認）
- **今回も公式サイトで未再確認（次回優先）**: hoheikyo, takinoya, yuen-sapporo, tateba, utopia-shiratama, yata, shirouma-so, ubuya, konansou, fuji-lake-hotel
- 観光庁多言語DBの八方の解説（日付なし）は「タトゥー不可」と記載。運営会社の現行FAQを優先


## 2026-12-11（週次タスクの同日再実行：確認のみ）
- **検証**: 新たに確認できた施設はなし。公式サイトの取得が許可待ちで拒否されたため、検索結果だけでは掲載内容を変えない。上の「公式サイトで未再確認」の10施設は次回も優先
- **追加・削除・変更**: なし（今週は #3 と #4 で計15件追加・ガイド2本を公開済みのため、追加とガイドは次週へ）
- **品質チェック**: build（差分なし）、インラインJS構文、20ページの表示、トップの56施設を確認

## 2026-12-11（週次タスクの手動再実行：残りの再確認）
- **再確認（10件、前回取得できなかった分）**
  - 公式ページで確認: tateba（トップページでタトゥーの方も利用可）, shirouma-so（日本語の公式ページと予約ページで貸切の時間・曜日を確認。タトゥーの記載はこの2ページにはなし）
  - 第三者情報のみ: hoheikyo, takinoya, yuen-sapporo, utopia-shiratama, yata, ubuya, konansou, fuji-lake-hotel（公式は未再確認のため次回も優先）
- **変更**: shirouma-so（貸切は月〜土・不定休を追記）, yuen-sapporo（大きなタトゥーは予約前に確認と追記）, takinoya（第三者ガイドでは共用浴場不可、客室風呂を前提にと追記）, konansou（過ぎたメンテ日付の記載を削除）
- **追加・削除**: なし（今週の追加・ガイド・ページ改善は #3・#4 で実施済み）
- **主な情報源**: tateba.com, shiroumaso.com/spring.html, kashikirionsen.com, japanese-onsen.com（滝乃家）, tattoofriendlyonsen.com（由縁）, tattoo-ja.com, travel.navitime.com, campinjapan.com, japanryokanguide.com, ryokansofjapan.com, ja.tattoo-go.in

## 2026-12-14（週次レビュー #5）
- **検証（11件）**
  - 公式・公的ページ: funaoka（京都市観光案内所の銭湯一覧 2026/8 でタトゥーOK・火曜定休 → 注記を更新）, goko-yu（同一覧でOK）, yuen-sapporo（公式Q&Aでシール可）, yoshinoike（山梨県公式でタトゥーフレンドリー）, obinata / sato-no-yu（運営の冬季告知 12/2 → 料金・定休日を更新）, hakone-yuryo（年末年始の営業案内）, tenzan（公式サイトのお知らせ。今回タトゥー方針は再確認していない）
  - 第三者情報のみ（公式未確認・次回も対象）: konansou, utopia-shiratama, yata
  - 公式が取得できず、または記載を確認できず: hoheikyo, takinoya, ubuya, fuji-lake-hotel
- **追加（6件、合計62件）**: 小杉湯（杉並の地域情報サイト・NAVITIME）, トロン温泉稲荷・天翔の湯・さがの温泉 天山の湯（京都市観光案内所の一覧）, 定山渓 ゆらく草庵・ラビスタ富士河口湖（第三者ガイド2件。公式は未確認のため「予約時に確認」）
- **追加を見送り**: ふじやま温泉（2026年11月末時点で休館中との情報）
- **削除**: なし
- **ガイド追加**: Onsen with Kids in Japan（/guides/onsen-with-kids/）
- **ページ改善**: Fuji（高速バス・特急・周遊バスの案内、日帰り施設の注意、FAQ 2件追加）。Kyoto の戦略欄を更新
- **Growth（docs/IDEAS.md）**: 箱根・白馬ページに「年末年始 2026–27」欄を追加。新アイデア追記
- **主な情報源**: global.kyoto.travel（25-pdf.pdf）, uds-hotels.com, yamanashi-kankou.jp, hakuba-happo-onsen.jp/blog/info/1032・1038, hakoneyuryo.jp/price, tenzan.jp, experience-suginami.tokyo, japantravel.navitime.com, japanese-onsen.com, mjkzo.com, fuji-yurari.jp/qa.html, fujiyamasan.com, rilg.or.jp, city.nerima.tokyo.jp, pref.osaka.lg.jp, bus.fujikyu.co.jp, ekitan.com
- **次回の検証候補**: hoheikyo, takinoya, ubuya, fuji-lake-hotel, 12/2確認の tokyo・hakone、次いで takayama


## 2026-12-21（週次レビュー #6）
- **検証（8件）**: ubuya（公式Q&Aで原則不可・カバーシール2枚10×10cmなら可、再確認）, hoheikyo / daikokuyu / kairyoyu / kotobukiyu（公式サイトにタトゥー記載なし、営業中 → 注記に "confirm at the desk" を追記）, fuji-lake-hotel（公式にタトゥー記載なし、営業中）, takinoya / konparuyu（公式サイトが取得できず未確認）
- **追加（5件、合計67件）**: おふろや和光（大阪・公式に「タトゥーOK」）, 夢の公衆浴場 五色（豊中・ガイドサイト2件のみ、公式に記載なし → 要確認）, 末広湯（日本橋・同上）, Kasuitei Ooya・Rakuyu（河口湖・貸切風呂。ガイドサイト2件、公式未確認 → 予約時に確認）
- **削除**: なし
- **ガイド追加**: Staying at a Ryokan in Japan, Step by Step（/guides/ryokan-stay-step-by-step/）
- **ページ改善**: Osaka（和光・五色・末広湯の追記、FAQ追加）
- **追加を見送り**: 第一滝本館（情報が食い違う）、北海道のa4jp単独情報の施設群（根拠1件のみ）、白馬・Fuji の単独情報施設
- **主な情報源**: ofuroya-wako.com, goshiki.co.jp, ubuya.co.jp/qa, hoheikyo.co.jp, daikokuyu.com, kairyou-yu.com, kotobukiyu.jp, fujilake.co.jp, tattoofriendlyonsen.com, tattoo-friendly.com, tattoo-ja.com, oyumeguri.com
- **次回の検証候補**: takinoya, konparuyu（公式取得不可）、gora-kansuiro, hakone-suimeisou, hirayu-no-mori, takanoyu, 五色・末広湯の公式確認

## 2026-12-22（週次レビュー #6 追加パス）
- **追加（2件、合計69件）**: OMO7大阪 湯屋（大阪・星野リゾート公式ページ。制限なし、ただし他の客が恐怖心を抱く可能性がある場合は利用不可。宿泊者のみ・非温泉）, OMO7旭川 サウナ プラトー（同様・宿泊者のみ・無料）。両ページの本文を再取得して確認
- **再検証の試み**: 強羅環翠楼・箱根水明荘・平湯の森・高の湯・滝乃家・金春湯は公式サイトが取得できず未確認。くらしたの湯（白馬）は公式にタトゥー記載なし・年末年始の営業時間のみ確認（追加は見送り）
- **見送り**: 城崎（外湯7か所はJNTO英語ページのみ）、草津（国交省資料は地域全体の表現）。新エリア追加は次回
- **Reddit**: この環境からは Reddit に到達できず、スレッド確認不可
- **主な情報源**: hoshinoresorts.com（OMO7大阪・旭川、グループ利用規則 2026-04-01 施行）

## 2026-12-24（公式の方針を再確認）
- **根拠を「公式」に変更（6件）**: daikokuyu-sumida（料金表とFAQに「タトゥーOK」）, hasunuma（公式FAQ）, umeyu（運営会社ゆとなみ社の公式サイト・全店舗で可）, takanoyu（公式Instagramのプロフィール。検索結果の表示で確認）, lavista-fuji・yuraku-soan（共立リゾート公式FAQ: 大浴場は不可、客室風呂・貸切風呂を案内）
- lavista-fuji: 客室の風呂は温泉ではなく沸かし湯（公式FAQ）のため説明を修正
- konansou: 施設からメールで回答（2026-12-24）。「基本的にはシールなどで隠せば利用できる」→ sticker_ok・公式に変更
- hirayu-no-mori: 施設からメールで回答（2026-12-24）。「タトゥーがあっても利用できる」→ 公式に変更
- fuji-lake-hotel: 施設からメールで回答（2026-12-24）。大浴場は不可、貸切風呂・客室風呂は可 → 公式に変更（シールで隠した場合の大浴場の扱いは確認中）

## 2026-12-25（施設からの回答）
- fuji-lake-hotel: 大浴場はシールで隠せば利用できる → sticker_ok に変更
- nozawa-oyu: 観光局から回答。外湯はタトゥーがあっても利用できるが、積極的に勧めてはいない → 根拠を「公的な観光団体」に変更
- gora-kansuiro: 掲載内容は現状のまま継続（施設の希望）
- takinoya: 施設からメールで回答（2026-12-24）。大浴場はシールなどで隠せば可、小さなものはハンドタオルで隠しても可 → sticker_ok・公式に変更
