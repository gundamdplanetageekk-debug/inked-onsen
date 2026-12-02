/* =====================================================================
  CONFIG — 収益化の設定はこのファイルだけ編集すればOK（全ページに自動反映）
  編集後は Cloudflare Pages に再アップロードするだけで反映されます。
===================================================================== */
const CONFIG = {
  SITE_NAME: 'Inked Onsen Japan',
  LAST_VERIFIED: 'December 2026',
  // Gumroad商品ができたら true にして gumroadDatabase のURLを設定
  SHOW_GUMROAD: false,

  // CJ (Commission Junction) — Booking.com APAC / Agoda はCJ経由で計測
  CJ_PID: '101947243',            // Inked Onsen のプロパティID
  CJ_DOMAIN: 'https://www.tkqlhce.com',
  // 広告主ごとのリンクID（Ad ID）。空なら通常リンク（収益なし）になります
  CJ_AD: {
    agoda: '17374359',            // Agoda（ディープリンク ?url= を付与）
    booking: ''                   // Booking.com APAC 承認後にAd IDを入れる
  },
  // Awin（ステータスのみ。承認の連絡があるまでリンクは入れない。プレースホルダーも不可）
  AWIN: { PUBLISHER_ID: '3174650', STATUS: 'pending', TRIP_COM: 'pending' },
  // Klook アフィリエイトID（aid）
  KLOOK_AID: '145406',   // 白馬スノーコンパスと同じKlookアカウント
  // Amazon アソシエイトタグ（例: yourtag-20）
  AMAZON_TAG: '',

  LINKS: {
    tattooSticker: 'https://www.amazon.com/s?k=waterproof+tattoo+cover+patch',
    rashGuard: 'https://www.amazon.com/s?k=long+sleeve+rash+guard',
    gumroadDatabase: 'https://gumroad.com/',
    klookOnsen: 'https://www.klook.com/search/result/?query=private%20onsen%20japan',
    esim: 'https://www.klook.com/search/result/?query=japan%20esim',
    pocketWifi: 'https://www.klook.com/search/result/?query=japan%20pocket%20wifi',
    airportTransfer: 'https://www.klook.com/search/result/?query=japan%20airport%20transfer',
    shinkansen: 'https://www.klook.com/search/result/?query=shinkansen%20ticket'
  },

  // エリアごとの宿検索キーワード
  AREA_SEARCH: {
    tokyo: 'Tokyo', hakone: 'Hakone', fuji: 'Fujikawaguchiko', kyoto: 'Kyoto',
    osaka: 'Osaka', takayama: 'Takayama', hakuba: 'Hakuba', beppu: 'Beppu',
    hokkaido: 'Noboribetsu'
  }
};

/* ---- ここから下は編集不要 ---- */
const withParam = (url, key, val) => {
  if (!val) return url;
  const u = new URL(url); u.searchParams.set(key, val); return u.toString();
};
// CJ のディープリンク: Ad IDが設定されていればCJ経由、なければ通常リンク
const cjWrap = (advertiser, target) => CONFIG.CJ_AD[advertiser]
  ? `${CONFIG.CJ_DOMAIN}/click-${CONFIG.CJ_PID}-${CONFIG.CJ_AD[advertiser]}?url=${encodeURIComponent(target)}`
  : target;
// 宿泊リンクの送り先：Booking.com の Ad ID が入るまでは Agoda に自動で振り替える
const STAY_PARTNER = CONFIG.CJ_AD.booking ? 'booking' : 'agoda';
const bookingUrl = (q) => STAY_PARTNER === 'booking'
  ? cjWrap('booking', `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(q + ' private onsen')}`)
  : cjWrap('agoda', `https://www.agoda.com/search?textToSearch=${encodeURIComponent(q)}`);
const hotelUrl = (name) => STAY_PARTNER === 'booking'
  ? cjWrap('booking', `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(name)}`)
  : cjWrap('agoda', `https://www.agoda.com/search?textToSearch=${encodeURIComponent(name)}`);
const agodaUrl = (q) => cjWrap('agoda',
  `https://www.agoda.com/search?textToSearch=${encodeURIComponent(q)}`);
// Klook はアフィリエイト用リダイレクト経由で計測
const klookWrap = (url) => CONFIG.KLOOK_AID
  ? `https://affiliate.klook.com/redirect?aid=${CONFIG.KLOOK_AID}&k_site=${encodeURIComponent(url)}` : url;
const klookSearch = (q) => klookWrap(`https://www.klook.com/search/result/?query=${encodeURIComponent(q)}`);
const klookUrl = (q) => klookWrap(
  `https://www.klook.com/search/result/?query=${encodeURIComponent(q + ' onsen')}`);
const amazonUrl = (url) => withParam(url, 'tag', CONFIG.AMAZON_TAG);
const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// 静的ページ上のリンクにアフィリエイトIDを付与
// <a data-aff="booking|agoda|klook" data-q="Hakone"> / <a data-link="tattooSticker" data-amazon>
function applyAffiliateLinks(root = document) {
  root.querySelectorAll('[data-aff]').forEach(a => {
    const q = a.dataset.q || 'Japan';
    a.href = { booking: bookingUrl, hotel: hotelUrl, klooksearch: klookSearch, agoda: agodaUrl, klook: klookUrl }[a.dataset.aff](q);
  });
  root.querySelectorAll('[data-link]').forEach(a => {
    const url = CONFIG.LINKS[a.dataset.link];
    if (url) a.href = a.hasAttribute('data-amazon') ? amazonUrl(url) : (url.includes('klook.com') ? klookWrap(url) : url);
  });
  // Booking.com 専用ボタンは、承認（Ad ID設定）までは非表示
  if (!CONFIG.CJ_AD.booking) root.querySelectorAll('[data-only="booking"]').forEach(e => e.style.display = 'none');
  root.querySelectorAll('[data-verified]').forEach(e => e.textContent = CONFIG.LAST_VERIFIED);
  root.querySelectorAll('[data-sitename]').forEach(e => e.textContent = CONFIG.SITE_NAME);
}
document.addEventListener('DOMContentLoaded', () => applyAffiliateLinks());
