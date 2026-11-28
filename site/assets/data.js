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
  "note": "A Sumida institution since 1949 near Tokyo Skytree, with sauna and a large rooftop-style outdoor bath. Open very late — great after Asakusa sightseeing."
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
  "note": "Stylish renovated sento with sauna and cold plunge, a short walk from Ebisu and Shibuya. English website."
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
  "note": "Operating since 1863 in the middle of Ginza. Small, classic, and famous for its tiled carp mural. Seasonal herbal baths."
 },
 {
  "id": "hasunuma",
  "area": "tokyo",
  "type": "fully_allowed",
  "kind": "Onsen sento",
  "name_en": "Hasunuma Onsen",
  "name_ja": "はすぬま温泉",
  "place": "Kamata, Ota",
  "url": null,
  "maps": "はすぬま温泉 大田区",
  "note": "Real black \"kuro-yu\" natural hot spring water inside a neighborhood sento, ~20 min by train from Shinagawa. English guidance available."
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
  "note": "Big, busy sento near Ueno and Asakusa with an outdoor rock bath, sauna and daily herbal baths. Certified \"Welcome! Sento\" inbound-friendly bathhouse."
 },
 {
  "id": "hakone-yuryo",
  "area": "hakone",
  "type": "private_onsen",
  "kind": "Day-use onsen",
  "name_en": "Hakone Yuryo",
  "name_ja": "箱根湯寮",
  "place": "Tonosawa, Hakone-Yumoto",
  "url": null,
  "maps": "箱根湯寮",
  "note": "19 private open-air bath rooms you can book by the hour — the easiest stress-free option in Hakone. Book ahead, especially weekends. Free shuttle from Hakone-Yumoto Station."
 },
 {
  "id": "tenzan",
  "area": "hakone",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Tenzan Tohji-kyo",
  "name_ja": "天山湯治郷",
  "place": "Okuyumoto, Hakone",
  "url": null,
  "maps": "天山湯治郷 箱根",
  "note": "Rustic riverside rotenburo with several open-air pools. Widely reported as tattoo-tolerant — but policy has been inconsistent over the years, so confirm at the desk."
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
  "note": "Historic ryokan reported as tattoo-friendly in all baths, including shared ones. Kaiseki dinner included in most plans.",
  "bookable": true
 },
 {
  "id": "hakone-suimeisou",
  "area": "hakone",
  "type": "fully_allowed",
  "kind": "Ryokan",
  "name_en": "Hakone Suimeisou",
  "name_ja": "箱根水明荘",
  "place": "Hakone-Yumoto",
  "url": null,
  "maps": "箱根水明荘",
  "note": "Riverside ryokan within walking distance of Hakone-Yumoto Station where tattooed guests can use the hot springs.",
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
  "url": null,
  "maps": "湖南荘 河口湖",
  "note": "Lakeside ryokan with Mt. Fuji views, rooms with open-air baths and 3 rentable private baths.",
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
  "url": null,
  "maps": "富士レークホテル",
  "note": "Classic lakefront hotel with Fuji-view rooms featuring open-air baths, plus private hot spring baths.",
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
  "note": "Iconic luxury inn. Tattoos not allowed in the public bath, but fine in rooms with an in-room private onsen — book one of those room types.",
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
  "url": "https://funaokaonsen.net/",
  "maps": "船岡温泉 京都",
  "note": "Kyoto's most famous old sento (1923) with carved wooden panels and an outdoor bath. Pairs well with Kinkaku-ji. Closed Tuesdays."
 },
 {
  "id": "umeyu",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Sauna no Umeyu",
  "name_ja": "サウナの梅湯",
  "place": "Kiyamachi, Shimogyo",
  "url": null,
  "maps": "サウナの梅湯 京都",
  "note": "Retro sento by the Takase River, run by a young team that has revived several Kyoto bathhouses. Easy walk from Kawaramachi."
 },
 {
  "id": "hakusanyu",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Hakusan-yu Takatsuji",
  "name_ja": "白山湯 高辻店",
  "place": "Shimogyo",
  "url": null,
  "maps": "白山湯 高辻店",
  "note": "Spacious local sento with a variety of baths and a sauna — a relaxed, local experience close to central Kyoto."
 },
 {
  "id": "kurama",
  "area": "kyoto",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Kurama Onsen",
  "name_ja": "くらま温泉",
  "place": "Kurama (north Kyoto)",
  "url": null,
  "maps": "くらま温泉",
  "note": "Mountain open-air bath surrounded by cedar forest, reachable on the Eizan Railway. Combine with the Kurama–Kibune hike."
 },
 {
  "id": "yata",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Onsen sento",
  "name_en": "Fureai Onsen Yata",
  "name_ja": "ふれあい温泉 矢田",
  "place": "Higashisumiyoshi",
  "url": null,
  "maps": "ふれあい温泉 矢田",
  "note": "Community bathhouse with real hot spring water, run under a human-rights foundation that explicitly welcomes everyone."
 },
 {
  "id": "irifune",
  "area": "osaka",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Irifune Onsen",
  "name_ja": "入舟温泉",
  "place": "Sakuragawa, Naniwa",
  "url": null,
  "maps": "入舟温泉 浪速区桜川2-14-19",
  "note": "Homely neighborhood sento near Namba. A taste of everyday Osaka bath culture, no cover-ups needed."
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
  "note": "Huge Edo-style garden onsen. Small tattoos are OK only if fully covered; visible tattoos are refused. (Note: nearby Spa World bans tattoos AND cover stickers.)"
 },
 {
  "id": "hirayu-no-mori",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Day-use onsen",
  "name_en": "Hirayu no Mori",
  "name_ja": "ひらゆの森",
  "place": "Hirayu, Okuhida",
  "url": null,
  "maps": "ひらゆの森 奥飛騨",
  "note": "16 open-air baths in a forest, 3 min from Hirayu Bus Terminal. Private onsen rooms also available. Perfect on the way to Kamikochi or Shin-Hotaka."
 },
 {
  "id": "inariyu",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Spa House Utopia Inari-yu",
  "name_ja": "稲荷湯 ゆーとぴあ",
  "place": "Hachikenmachi, Takayama",
  "url": null,
  "maps": "ゆーとぴあ 稲荷湯 高山",
  "note": "Local bathhouse with sauna in Takayama town — a quick soak after the old-town streets. Closes 10 PM."
 },
 {
  "id": "takanoyu",
  "area": "takayama",
  "type": "fully_allowed",
  "kind": "Sento",
  "name_en": "Takanoyu",
  "name_ja": "鷹の湯",
  "place": "Takayama town",
  "url": null,
  "maps": "鷹の湯 高山",
  "note": "Long-established, renovated public bath on a hillside residential street in Takayama."
 },
 {
  "id": "takayama-ouan",
  "area": "takayama",
  "type": "private_onsen",
  "kind": "Hotel",
  "name_en": "Takayama Ouan",
  "name_ja": "高山桜庵",
  "place": "Near Takayama Station",
  "url": null,
  "maps": "高山桜庵",
  "note": "5 min walk from Takayama Station, with 3 types of rentable private hot spring baths and a rooftop bath.",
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
  "url": "https://www.hoheikyo.co.jp/",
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
  "url": null,
  "maps": "滝乃家 登別",
  "note": "Book a room with a private open-air bath with source-flowing water — the zero-worry way to experience Noboribetsu with any tattoo size.",
  "bookable": true
 }
];
