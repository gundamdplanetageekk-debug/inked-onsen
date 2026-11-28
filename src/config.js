/* =====================================================================
  CONFIG — 収益化の設定はこのファイルだけ編集すればOK（全ページに自動反映）
  編集後は Cloudflare Pages に再アップロードするだけで反映されます。
===================================================================== */
const CONFIG = {
  SITE_NAME: 'Inked Onsen Japan',
  LAST_VERIFIED: 'November 2026',
  // Gumroad商品ができたら true にして gumroadDatabase のURLを設定
  SHOW_GUMROAD: false,

  // Booking.com アフィリエイトID（aid）。未取得なら空文字のままで通常リンクになります
  BOOKING_AID: '',
  // Agoda のサイトID（cid）
  AGODA_CID: '',
  // Klook アフィリエイトID（aid）
  KLOOK_AID: '145406',   // 白馬スノーコンパスと同じKlookアカウント
  // Amazon アソシエイトタグ（例: yourtag-20）
  AMAZON_TAG: '',

  LINKS: {
    tattooSticker: 'https://www.amazon.com/s?k=waterproof+tattoo+cover+patch',
    rashGuard: 'https://www.amazon.com/s?k=long+sleeve+rash+guard',
    gumroadDatabase: 'https://gumroad.com/',
    // 問い合わせ用Googleフォームの共有URL（https://forms.gle/... ）
    contactForm: '',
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
const bookingUrl = (q) => withParam(
  `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(q + ' private onsen')}`, 'aid', CONFIG.BOOKING_AID);
const hotelUrl = (name) => withParam(
  `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(name)}`, 'aid', CONFIG.BOOKING_AID);
const agodaUrl = (q) => withParam(
  `https://www.agoda.com/search?textToSearch=${encodeURIComponent(q)}`, 'cid', CONFIG.AGODA_CID);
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
  root.querySelectorAll('[data-verified]').forEach(e => e.textContent = CONFIG.LAST_VERIFIED);
  root.querySelectorAll('[data-sitename]').forEach(e => e.textContent = CONFIG.SITE_NAME);
}
document.addEventListener('DOMContentLoaded', () => applyAffiliateLinks());
