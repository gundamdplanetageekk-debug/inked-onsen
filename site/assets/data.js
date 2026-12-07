// 自動生成ファイル（編集は src/facilities.json で）
const AREAS = [
 {
  "id": "all",
  "label": "All areas"
 },
 {
  "id": "tokyo",
  "label": "Tokyo"
 },
 {
  "id": "hakone",
  "label": "Hakone"
 },
 {
  "id": "fuji",
  "label": "Mt. Fuji / Five Lakes"
 },
 {
  "id": "kyoto",
  "label": "Kyoto"
 },
 {
  "id": "osaka",
  "label": "Osaka"
 },
 {
  "id": "takayama",
  "label": "Takayama / Okuhida"
 },
 {
  "id": "hakuba",
  "label": "Hakuba / Nozawa"
 },
 {
  "id": "beppu",
  "label": "Beppu / Yufuin"
 },
 {
  "id": "hokkaido",
  "label": "Sapporo / Noboribetsu"
 }
];
const TYPES = {
 "fully_allowed": {
  "label": "Tattoos fully allowed",
  "short": "Fully allowed",
  "cls": "bg-matcha/15 text-matcha border-matcha/30"
 },
 "sticker_ok": {
  "label": "OK if covered",
  "short": "Cover required",
  "cls": "bg-hinoki/20 text-[#8a6a2f] border-hinoki/40"
 },
 "private_onsen": {
  "label": "Private onsen (no rules)",
  "short": "Private onsen",
  "cls": "bg-ai/10 text-ai border-ai/30"
 }
};
const FACILITIES = [
 {
  "id": "daikokuyu-sumida",
  "area": "tokyo",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Daikoku-yu",
  "name_ja": "大黒湯",
  "place": "Oshiage, Sumida",
  "url": null,
  "maps": "大黒湯 墨田区 押上",
  "note": "A Sumida institution since 1949 near Tokyo Skytree, with a large outdoor rock bath and a sauna (extra fee). Open through the night until mid-morning on most days (closed Tuesdays) — great after Asakusa sightseeing. No official tattoo statement; widely reported as tattoo-friendly."
 },
 {
  "id": "kairyoyu",
  "area": "tokyo",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Kairyo-yu",
  "name_ja": "改良湯",
  "place": "Ebisu, Shibuya",
  "url": "https://kairyou-yu.com/en",
  "maps": "改良湯 渋谷区東2-19-9",
  "note": "Stylish renovated sento with sauna, cold plunge and a carbonated bath, a short walk from Ebisu and Shibuya. Closed Saturdays. English website; tattoo-friendly according to Tokyo media reports."
 },
 {
  "id": "konparuyu",
  "area": "tokyo",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Konparu-yu",
  "name_ja": "金春湯",
  "place": "Ginza, Chuo",
  "url": null,
  "maps": "金春湯 銀座",
  "note": "Operating since 1863 in the middle of Ginza. Small and classic, with a Kutani-tile carp mural and a Mt. Fuji painting. Reported as tattoo-friendly — confirm at the desk."
 },
 {
  "id": "hasunuma",
  "area": "tokyo",
  "type": "fully_allowed",
  "kind": "Onsen sento",
  "name_en": "Hasunuma Onsen",
  "name_ja": "はすぬま温泉",
  "place": "Nishi-Kamata, Ota",
  "url": "https://www.hasunuma-onsen.com/",
  "maps": "はすぬま温泉 大田区",
  "note": "Natural hot spring water inside a neighborhood sento, a 2-minute walk from Hasunuma Station (Tokyu Ikegami Line, one stop from Kamata). Closed Tuesdays. Reported as tattoo-friendly — confirm at the desk."
 },
 {
  "id": "kotobukiyu",
  "area": "tokyo",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Kotobuki-yu",
  "name_ja": "寿湯",
  "place": "Higashi-Ueno, Taito",
  "url": null,
  "maps": "寿湯 台東区東上野",
  "note": "Big, busy sento near Ueno and Asakusa with an outdoor rock bath, herbal bath and sauna (extra fee). Open late into the night. Reported as tattoo-friendly by Tokyo media."
 },
 {
  "id": "hakone-yuryo",
  "area": "hakone",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Hakone Yuryo",
  "name_ja": "箱根湯寮",
  "place": "Tonosawa, Hakone-Yumoto",
  "url": "https://hakoneyuryo.jp/english",
  "maps": "箱根湯寮",
  "note": "Its official site says tattoo restrictions were lifted on 1 April 2025, so the shared baths are open to tattooed guests too. Also has 19 private open-air bath rooms (2-hour minimum, book ahead on weekends). Free shuttle from Hakone-Yumoto Station."
 },
 {
  "id": "tenzan",
  "area": "hakone",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Tenzan Tohji-kyo",
  "name_ja": "天山湯治郷",
  "place": "Okuyumoto, Hakone",
  "url": "https://tenzan.jp/",
  "maps": "天山湯治郷 箱根",
  "note": "Rustic riverside rotenburo with several open-air pools. Tattoos are tolerated, but the Hakone tourist association reports it asks guests not to come with full-body tattoos or in large tattooed groups — confirm at the desk. Closed for a few days each December for maintenance."
 },
 {
  "id": "gora-kansuiro",
  "area": "hakone",
  "type": "fully_allowed",
  "kind": "Ryokan",
  "name_en": "Gora Kansuiro",
  "name_ja": "強羅環翠楼",
  "place": "Gora, Hakone",
  "url": null,
  "maps": "強羅環翠楼",
  "note": "Historic ryokan reported to accept tattooed guests in its baths. Kaiseki dinner included in most plans. Policy is not published officially — confirm with the ryokan when booking.",
  "bookable": true
 },
 {
  "id": "hakone-suimeisou",
  "area": "hakone",
  "type": "private_onsen",
  "kind": "Ryokan",
  "name_en": "Hakone Suimeisou",
  "name_ja": "箱根水明荘",
  "place": "Hakone-Yumoto",
  "url": null,
  "maps": "箱根水明荘",
  "note": "Riverside ryokan within walking distance of Hakone-Yumoto Station. Reported policy: tattoos are fine in the private open-air baths; in the public baths they must be covered with your own waterproof stickers. Confirm when booking.",
  "bookable": true
 },
 {
  "id": "konansou",
  "area": "fuji",
  "type": "private_onsen",
  "kind": "Ryokan",
  "name_en": "Konansou",
  "name_ja": "湖南荘",
  "place": "Lake Kawaguchi",
  "url": "https://www.konansou.com/",
  "maps": "湖南荘 河口湖",
  "note": "Lakeside ryokan with Mt. Fuji views, rooms with open-air baths and 3 private baths for overnight guests. No official tattoo policy for the shared baths — use the private options and confirm at the desk. Closed for maintenance on some dates (e.g. Dec 7–11, 2026).",
  "bookable": true
 },
 {
  "id": "fuji-lake-hotel",
  "area": "fuji",
  "type": "private_onsen",
  "kind": "Hotel",
  "name_en": "Fuji Lake Hotel",
  "name_ja": "富士レークホテル",
  "place": "Lake Kawaguchi",
  "url": "https://www.fujilake.co.jp/",
  "maps": "富士レークホテル",
  "note": "Classic lakefront hotel with Fuji-view rooms featuring open-air baths, plus two private hot spring baths for overnight guests, booked at the front desk on the day. Confirm the tattoo policy at the desk.",
  "bookable": true
 },
 {
  "id": "ubuya",
  "area": "fuji",
  "type": "private_onsen",
  "kind": "Luxury ryokan",
  "name_en": "Ubuya",
  "name_ja": "うぶや",
  "place": "Lake Kawaguchi",
  "url": "https://www.ubuya.co.jp/",
  "maps": "うぶや 河口湖",
  "note": "Iconic luxury inn. Tattoos are generally not allowed in the large bath (small ones that fit under two 10×10 cm cover stickers may be accepted — ask at the desk). Book a room with its own open-air bath for a worry-free soak.",
  "bookable": true
 },
 {
  "id": "yoshinoike",
  "area": "fuji",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Yoshinoike Onsen",
  "name_ja": "葭之池温泉",
  "place": "Fujiyoshida",
  "url": null,
  "maps": "葭之池温泉 富士吉田市",
  "note": "Family-run hot spring dating back to the 1850s, a minute from Yoshiikeonsenmae Station on the Fujikyu Line. Yamanashi's official tourism site describes it as long tattoo-friendly; there's a tatami lounge serving local Yoshida udon."
 },
 {
  "id": "hotel-koryu",
  "area": "fuji",
  "type": "fully_allowed",
  "kind": "Onsen hotel",
  "name_en": "Hotel Koryu",
  "name_ja": "ホテル湖龍",
  "place": "Azagawa, Fujikawaguchiko",
  "url": null,
  "maps": "ホテル湖龍 富士河口湖町浅川",
  "note": "Lakeside onsen hotel near Lake Kawaguchi with outdoor baths and a bookable private family bath. Several 2026 guides report tattooed guests can use the shared baths without covering up, but it's not on an official page we could check — confirm when booking.",
  "bookable": true
 },
 {
  "id": "funaoka",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Funaoka Onsen",
  "name_ja": "船岡温泉",
  "place": "Murasakino, Kita-ku",
  "url": "https://1010.kyoto/spot/funaokaonsen/",
  "maps": "船岡温泉 京都",
  "note": "Kyoto's most famous old sento, in a building dating from 1923, with carved wooden panels and an outdoor bath. Widely reported as tattoo-friendly, though it publishes no policy. The Kyoto sento cooperative lists it as closed Tuesdays (some guides say open daily), so check before you go. Pairs well with Kinkaku-ji."
 },
 {
  "id": "umeyu",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Sauna no Umeyu",
  "name_ja": "サウナの梅湯",
  "place": "Kiyamachi, Shimogyo",
  "url": "https://yutonamisha.com/sento/umeyu/",
  "maps": "サウナの梅湯 京都",
  "note": "Retro sento near Kawaramachi-Gojo, revived in 2015 by the team that now runs bathhouses across Kansai and beyond. Open early morning until 2 AM, closed Thursdays; the dry sauna is included in the standard sento fee. Reported as tattoo-friendly, but there's no official statement — confirm at the desk."
 },
 {
  "id": "hakusanyu",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Hakusan-yu Takatsuji",
  "name_ja": "白山湯 高辻店",
  "place": "Shimogyo",
  "url": "https://1010.kyoto/spot/hakusanyutakatsuji/",
  "maps": "白山湯 高辻店",
  "note": "Spacious local sento with a sauna, cold bath, medicinal bath and jet baths, walkable from Shijo/Karasuma. Closed Saturdays per the Kyoto sento cooperative. Reported as tattoo-friendly in travel guides, but no official policy — confirm at the desk."
 },
 {
  "id": "kurama",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Day spa (onsen)",
  "name_en": "Kurama Onsen",
  "name_ja": "くらま温泉",
  "place": "Kurama (north Kyoto)",
  "url": "https://kurama-spa.com/",
  "maps": "くらま温泉",
  "note": "Mountain hot spring that reopened under new owners in November 2024 as a day spa with an outdoor bath, sauna and cold plunge. Its official FAQ says guests with tattoos may bathe. 10 minutes' walk (or free shuttle) from Eizan Railway Kurama Station; some days are closed or privately booked, so check the calendar."
 },
 {
  "id": "yata",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Onsen sento",
  "name_en": "Fureai Onsen Yata",
  "name_ja": "ふれ愛温泉 矢田",
  "place": "Higashisumiyoshi",
  "url": null,
  "maps": "ふれ愛温泉矢田 東住吉区矢田6-3-16",
  "note": "Community bathhouse with real hot spring water in south Osaka. Recent visitor reports say tattooed bathers are admitted, but there is no official written policy — confirm at the desk."
 },
 {
  "id": "irifune",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Irifune Onsen",
  "name_ja": "入船温泉",
  "place": "Haginochaya, Nishinari",
  "url": null,
  "maps": "入船温泉 西成区萩之茶屋1-6-3",
  "note": "Old-school neighborhood sento in Nishinari, south of Namba. Tattoo-friendly according to multiple 2025–26 listings; confirm at the desk."
 },
 {
  "id": "solaniwa",
  "area": "osaka",
  "type": "sticker_ok",
  "kind": "Onsen theme park",
  "name_en": "Solaniwa Onsen Osaka Bay Tower",
  "name_ja": "空庭温泉 OSAKA BAY TOWER",
  "place": "Bentencho",
  "url": null,
  "maps": "空庭温泉 OSAKA BAY TOWER",
  "note": "Huge Edo-style garden onsen. Tattoos are accepted only if completely covered with Solaniwa's own cover stickers, sold on site (no limit on the number). Visible tattoos are refused. (Nearby Spa World bans tattoos, including covered ones.)"
 },
 {
  "id": "tateba",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Healthy Onsen Tateba",
  "name_ja": "ヘルシー温泉タテバ",
  "place": "Sakuragawa, Naniwa",
  "url": "https://tateba.com/",
  "maps": "ヘルシー温泉タテバ 浪速区桜川2-14-19",
  "note": "Sento with saunas about 10 minutes' walk from JR Namba and Sakuragawa stations. Its official FAQ says guests with tattoos are welcome. Check the price list on arrival."
 },
 {
  "id": "utopia-shiratama",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Utopia Shiratama Onsen",
  "name_ja": "ユートピア白玉温泉",
  "place": "Gamo, Joto-ku (near Kyobashi)",
  "url": "https://utopia-shiratama.com/",
  "maps": "ユートピア白玉温泉 城東区蒲生2-7-36",
  "note": "Popular community sento about 10 minutes' walk from Kyobashi. Its official FAQ says tattoos are no problem because it is an ordinary public bath."
 },
 {
  "id": "kaneyoshi",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Ryokan",
  "name_en": "Kaneyoshi Ryokan",
  "name_ja": "かねよし旅館",
  "place": "Soemoncho, Chuo (Dotonbori)",
  "url": "https://kaneyosi.jp/",
  "maps": "かねよし旅館 大阪市中央区宗右衛門町3-12",
  "note": "Traditional ryokan steps from Dotonbori, about 3 minutes' walk from Nipponbashi Station. Its official FAQ says guests with tattoos may use the shared large bath, while asking for understanding that some other guests may feel uneasy.",
  "bookable": true
 },
 {
  "id": "hirayu-no-mori",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Hirayu no Mori",
  "name_ja": "ひらゆの森",
  "place": "Hirayu, Okuhida",
  "url": "https://www.hirayunomori.co.jp/",
  "maps": "ひらゆの森 奥飛騨",
  "note": "16 open-air baths in a forest, about 3 minutes' walk from Hirayu Bus Terminal, plus two private bath rooms for day use (12:00–15:00). Tattoo-friendly according to several travel guides, but there's no official statement — confirm at the desk. A handy stop on the way to Kamikochi or Shin-Hotaka."
 },
 {
  "id": "inariyu",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Yutopia Inari-yu",
  "name_ja": "ゆうとぴあ稲荷湯",
  "place": "Hachikenmachi, Takayama",
  "url": null,
  "maps": "ゆうとぴあ稲荷湯 高山市八軒町",
  "note": "Local bathhouse in Takayama town, renovated and reopened in May 2026 with a new sauna. Open until 10 PM, closed Tuesdays. We could not find a published tattoo policy in our December 2026 check — confirm at the desk."
 },
 {
  "id": "takanoyu",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Takanoyu",
  "name_ja": "鷹の湯（空町銭湯 鷹の湯パラダイス）",
  "place": "Takayama town",
  "url": null,
  "maps": "鷹の湯 高山市宗猷寺町",
  "note": "Neighborhood bathhouse in Takayama's eastern temple district, expanded in 2022 with a wood-fired sauna, cold plunge and outdoor area. Closed Wednesdays. No published tattoo policy — confirm at the desk."
 },
 {
  "id": "takayama-ouan",
  "area": "takayama",
  "type": "private_onsen",
  "kind": "Hotel",
  "name_en": "Takayama Ouan",
  "name_ja": "高山桜庵",
  "place": "Near Takayama Station",
  "url": "https://dormy-hotels.com/resort/hotels/takayama/",
  "maps": "高山桜庵",
  "note": "5 min walk from Takayama Station. Three free private baths (first come, first served, 30 minutes each) plus a 13th-floor rooftop bath. The hotel group's general policy refuses tattoos in shared baths in principle, so plan on the private baths and confirm at the desk.",
  "bookable": true
 },
 {
  "id": "happo-no-yu",
  "area": "hakuba",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Hakuba Happo no Yu",
  "name_ja": "八方の湯",
  "place": "Happo, Hakuba",
  "url": null,
  "maps": "八方の湯 白馬",
  "note": "One of Hakuba Happo's three local tattoo-friendly public onsen. Strong alkaline \"beauty\" water, cashless payment accepted."
 },
 {
  "id": "mimizuku",
  "area": "hakuba",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Mimizuku no Yu",
  "name_ja": "みみずくの湯",
  "place": "Hakuba",
  "url": null,
  "maps": "みみずくの湯 白馬",
  "note": "Rotenburo with views of the Northern Alps — magical in falling snow. Walkable from Snow Peak Land Station."
 },
 {
  "id": "nozawa-oyu",
  "area": "hakuba",
  "type": "fully_allowed",
  "kind": "Free public bath",
  "name_en": "Nozawa Onsen Soto-yu (incl. Oyu)",
  "name_ja": "野沢温泉 外湯（大湯ほか）",
  "place": "Nozawa Onsen village",
  "url": null,
  "maps": "大湯 野沢温泉",
  "note": "13 free village bathhouses maintained by locals and generally tattoo-tolerant. Very hot water, no soap/towels provided — bring your own and leave a small donation. Ask politely first."
 },
 {
  "id": "shirouma-so",
  "area": "hakuba",
  "type": "fully_allowed",
  "kind": "Ryokan",
  "name_en": "Shirouma-so",
  "name_ja": "しろうま荘",
  "place": "Happo, Hakuba",
  "url": "https://shiroumaso.com/english/spring.php",
  "maps": "しろうま荘 白馬村八方5004",
  "note": "Family-run ryokan 2 minutes' walk from Happo Bus Terminal whose official English page describes its natural Hakuba Happo hot spring bath as tattoo friendly. The bath can be reserved for one hour of private use (11:00–15:00), and non-guests can bathe if they call ahead.",
  "bookable": true
 },
 {
  "id": "sierra-hakuba",
  "area": "hakuba",
  "type": "private_onsen",
  "kind": "Resort hotel",
  "name_en": "Hotel Sierra Resort Hakuba",
  "name_ja": "ホテルシェラリゾート白馬",
  "place": "Hokujo, Hakuba",
  "url": null,
  "maps": "ホテルシェラリゾート白馬",
  "note": "Resort hotel with indoor and outdoor hot spring baths about 10 minutes by car from JR Hakuba Station. The hotel's published FAQ says tattoos small enough to hide under one hand are fine in the shared baths; for larger ones use its guest-only private baths.",
  "bookable": true
 },
 {
  "id": "takegawara",
  "area": "beppu",
  "type": "fully_allowed",
  "kind": "Public onsen",
  "name_en": "Takegawara Onsen",
  "name_ja": "竹瓦温泉",
  "place": "Motomachi, Beppu",
  "url": "https://www.city.beppu.oita.jp/seikatu/gaikokujinmuke/ei/detail7.html",
  "maps": "竹瓦温泉",
  "note": "Beppu's symbol: a 1938 wooden bathhouse with Beppu's only indoor sand bath. Officially listed as tattoo-friendly by Oita tourism."
 },
 {
  "id": "hyotan",
  "area": "beppu",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Hyotan Onsen",
  "name_ja": "ひょうたん温泉",
  "place": "Kannawa, Beppu",
  "url": "http://www.hyotan-onsen.com/english/",
  "maps": "ひょうたん温泉 別府",
  "note": "Founded 1922. Waterfall baths, steam baths, sand baths, plus bookable private family baths. Food steamed with onsen vapor."
 },
 {
  "id": "tanoyu",
  "area": "beppu",
  "type": "fully_allowed",
  "kind": "Public onsen",
  "name_en": "Tanoyu Onsen",
  "name_ja": "田の湯温泉",
  "place": "Beppu city",
  "url": null,
  "maps": "田の湯温泉 別府",
  "note": "Simple local bathhouse dating back to the Edo period, listed as tattoo-friendly by Oita tourism. Cheap and authentic."
 },
 {
  "id": "yamashiroya",
  "area": "beppu",
  "type": "fully_allowed",
  "kind": "Ryokan (day use)",
  "name_en": "Ryokan Yamashiroya (Yufuin)",
  "name_ja": "旅館 山城屋",
  "place": "Yufuin",
  "url": null,
  "maps": "旅館 山城屋 由布院",
  "note": "Wooden ryokan in Yufuin that welcomes international guests and tattoos; day-use bathing usually 10:00–16:00.",
  "bookable": true
 },
 {
  "id": "musouen",
  "area": "beppu",
  "type": "private_onsen",
  "kind": "Hotel (day use)",
  "name_en": "Yama no Hotel Musouen (Yufuin)",
  "name_ja": "山のホテル 夢想園",
  "place": "Yufuin",
  "url": null,
  "maps": "山のホテル夢想園",
  "note": "Famous for its huge open-air bath facing Mt. Yufu. Private family baths available on a walk-in basis — use these if you have tattoos.",
  "bookable": true
 },
 {
  "id": "hoheikyo",
  "area": "hokkaido",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Hoheikyo Onsen",
  "name_ja": "豊平峡温泉",
  "place": "Jozankei, Sapporo",
  "url": "https://hoheikyo.co.jp/",
  "maps": "豊平峡温泉",
  "note": "One of Japan's largest open-air baths, ~1 hr from Sapporo. Stunning in snowfall. Also known for its Indian curry restaurant."
 },
 {
  "id": "takinoya",
  "area": "hokkaido",
  "type": "private_onsen",
  "kind": "Ryokan",
  "name_en": "Noboribetsu Onsen Takinoya",
  "name_ja": "登別温泉 滝乃家",
  "place": "Noboribetsu",
  "url": "http://www.takinoya.co.jp/",
  "maps": "滝乃家 登別",
  "note": "Book a room with a private open-air bath for a zero-worry soak in Noboribetsu's mineral-rich water. No published tattoo policy for the shared baths — confirm at the desk.",
  "bookable": true
 },
 {
  "id": "yuen-sapporo",
  "area": "hokkaido",
  "type": "sticker_ok",
  "kind": "Onsen ryokan",
  "name_en": "Onsen Ryokan Yuen Sapporo",
  "name_ja": "温泉旅館 由縁 札幌",
  "place": "Kita 1-jo Nishi 7, Chuo-ku",
  "url": "https://www.uds-hotels.com/en/yuen/sapporo/",
  "maps": "温泉旅館 由縁 札幌",
  "note": "Ryokan-style hotel in central Sapporo with an open-air hot spring bath for overnight guests. Its official Q&A says tattoos are fine if covered with stickers, which are sold at reception.",
  "bookable": true
 },
 {
  "id": "goko-yu",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Goko-yu",
  "name_ja": "五香湯",
  "place": "Omiya-Gojo, Shimogyo",
  "url": "http://www.gokouyu.net/",
  "maps": "五香湯 京都市下京区",
  "note": "Busy neighborhood sento with two saunas, a cold bath and an outdoor bath. Kyoto City's official tourist information centre lists it as tattoo OK. Closed Mondays and the 3rd Tuesday; opens early on Sundays. City bus to Omiya Gojo."
 },
 {
  "id": "kai-okuhida",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Ryokan",
  "name_en": "KAI Okuhida",
  "name_ja": "界 奥飛騨",
  "place": "Hirayu Onsen, Okuhida",
  "url": "https://hoshinoresorts.com/en/hotels/kaiokuhida",
  "maps": "界 奥飛騨",
  "note": "Hoshino Resorts ryokan in Hirayu Onsen, about an hour from Takayama Station by bus or car. The group's official FAQ says it does not restrict baths based on tattoos, but staff may refuse if other guests could be uncomfortable — confirm when booking. Rooms with open-air baths are available.",
  "bookable": true
 },
 {
  "id": "kai-hakone",
  "area": "hakone",
  "type": "fully_allowed",
  "kind": "Ryokan",
  "name_en": "KAI Hakone",
  "name_ja": "界 箱根",
  "place": "Yumoto-chaya, Hakone-Yumoto",
  "url": "https://hoshinoresorts.com/en/hotels/kaihakone",
  "maps": "界 箱根",
  "note": "Riverside Hoshino Resorts ryokan by the Sukumo River, reached by Hakone Tozan Bus from Hakone-Yumoto Station. The group's official FAQ says it does not restrict baths based on tattoos, though staff may refuse if other guests could be uncomfortable — confirm when booking.",
  "bookable": true
 },
 {
  "id": "radium-shinsekai",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Shinsekai Radium Onsen",
  "name_ja": "新世界ラジウム温泉",
  "place": "Shinsekai, Naniwa",
  "url": "https://radium.co.jp/",
  "maps": "新世界ラジウム温泉",
  "note": "Sento near Tsutenkaku whose official site says tattooed guests are not just accepted but welcome. Opens at 6 AM, with an outdoor bath facing Tsutenkaku, steam sauna and carbonated bath. A towel set is sold for travelers arriving empty-handed."
 },
 {
  "id": "kamenoi-fuji",
  "area": "fuji",
  "type": "sticker_ok",
  "kind": "Hotel",
  "name_en": "Kamenoi Hotel Fuji",
  "name_ja": "亀の井ホテル 富士",
  "place": "Kamiyoshida, Fujiyoshida",
  "url": "https://kamenoi-hotels.com/fuji/",
  "maps": "亀の井ホテル 富士",
  "note": "Hot spring hotel about 5 minutes by car from Kawaguchiko IC. Its official FAQ says tattoos are refused in the large bath unless fully hidden with cover stickers, so other guests can't see them. Overnight guests only (no day bathing); shuttle from Kawaguchiko Station by reservation.",
  "bookable": true
 },
 {
  "id": "grandome-oshino",
  "area": "fuji",
  "type": "private_onsen",
  "kind": "Glamping",
  "name_en": "Grandome Fuji Oshino",
  "name_ja": "グランドーム富士忍野",
  "place": "Oshino Village",
  "url": "https://www.glamping-oshino.com/",
  "maps": "グランドーム富士忍野",
  "note": "Glamping resort where every unit has its own natural hot spring bath, usable any time during your stay. Its official Q&A confirms tattooed guests can use it because the bath is private. No day use."
 },
 {
  "id": "mahoroba",
  "area": "hokkaido",
  "type": "private_onsen",
  "kind": "Onsen hotel",
  "name_en": "Hotel Mahoroba (Noboribetsu)",
  "name_ja": "ホテルまほろば",
  "place": "Noboribetsu Onsen",
  "url": null,
  "maps": "ホテルまほろば 登別温泉町65",
  "note": "Large Noboribetsu hotel. In a 2024 answer on a Japanese booking site, the hotel said tattooed guests can't use the large baths or shared open-air baths and should book a room with its own open-air bath (there are no reservable private baths). Confirm when booking.",
  "bookable": true
 }
];
