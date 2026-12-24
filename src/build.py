#!/usr/bin/env python3
"""サイト生成スクリプト。  python3 build.py  で ../site/ に公開用一式を出力します。
SITE_URL は公開URL（独自ドメイン取得後はそれに変更して再実行）。"""
import glob, json, os, re, shutil, html, subprocess, tempfile
from datetime import date
from areas import AREAS_CONTENT
from guides import GUIDES

SITE_URL = os.environ.get("SITE_URL", "https://onsen.japantravellabs.com").rstrip("/")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "site")

data = json.load(open(os.path.join(HERE, "facilities.json"), encoding="utf-8"))
AREAS = [a for a in data["AREAS"] if a["id"] != "all"]
TYPES = data["TYPES"]
EVIDENCE = data["EVIDENCE"]
FAC = data["FACILITIES"]
AREA_LABEL = {a["id"]: a["label"] for a in AREAS}
esc = html.escape

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta name="google-site-verification" content="b9c7XRA2JWBz0IXNcKzrsfeB9pHUiMDdmmQXeKGnfag" />
<meta name="google-site-verification" content="GGKspQc_b-qxuitV6atRbqbr2g6L4U82djkk15HHZes" />
<meta name="google-site-verification" content="u1-nzyFHDjRqh8GD4tUpd3dpkGU2hq128Kvzmn0zj0Q" />
<meta name="p:domain_verify" content="0b0e863b06a58cd6ec56631e818a3e24"/>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5430601809748856" crossorigin="anonymous"></script>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>{title}</title>
<meta name="description" content="{meta}" />
<link rel="canonical" href="{url}" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{meta}" />
<meta property="og:url" content="{url}" />
<meta property="og:type" content="article" />
<meta property="og:image" content="{og}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#1f2a2e" />
<script src="https://cdn.tailwindcss.com"></script>
<script src="/assets/tailwind-theme.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;700&family=Noto+Serif+JP:wght@500;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/assets/site.css" />
<script src="/assets/config.js"></script>
{jsonld}
</head>
<body class="bg-washi text-sumi font-sans antialiased">
"""

FOOT = """
<footer class="mt-16 border-t border-sumi/10">
  <div class="max-w-3xl mx-auto px-5 py-8 text-xs text-sumi/60 leading-relaxed">
    <p><strong>Disclaimer:</strong> Tattoo policies are set by each facility and can change without notice. Please check the official website or contact the facility for the latest rules before visiting. Staff decisions on the day are final. This site is not affiliated with any listed facility.</p>
    <p class="mt-3">Some links are affiliate links (Booking.com, Agoda, Klook, Amazon, etc.). We may earn a commission at no extra cost to you.</p>
    <p class="mt-3">© {year} <span data-sitename>Inked Onsen Japan</span> · <a href="/" class="underline">Home</a> · <a href="/about/" class="underline">About</a> · <a href="/privacy/" class="underline">Privacy</a> · <a href="/contact/" class="underline">Contact</a></p>
  </div>
</footer>
<a href="/#phrases" class="fixed bottom-5 right-5 z-40 rounded-full bg-beni text-white shadow-lg px-5 py-4 font-semibold text-sm"><span class="font-serif">日本語</span> cards</a>
</body>
</html>
"""

def page_head(title, meta, url, jsonld="", og="default"):
    """<head> for every generated page. The site name is dropped from long titles so search results don't cut them."""
    full = f"{title} | Inked Onsen Japan"
    if not os.path.exists(os.path.join(HERE, "og", og + ".jpg")): og = "default"
    # Pages kept out of search repeat other pages, so they carry no AdSense code (owner approved 2026-12-24).
    base = re.sub(r'<script async src="https://pagead2\.googlesyndication\.com[^>]*></script>\n?', "", HEAD) if 'content="noindex' in jsonld else HEAD
    return (base.replace("<title>{title}</title>", "<title>" + esc(full if len(full) <= 62 else title).replace("{", "{{").replace("}", "}}") + "</title>")
            .format(title=esc(title), meta=esc(meta), url=url, jsonld=jsonld, og=f"{SITE_URL}/assets/og/{og}.jpg"))

def badge(f):
    """(text, classes) for the policy badge. "Fully allowed" is kept for policies we can trace to the facility or a tourism body."""
    t, ev = TYPES[f["type"]], f.get("evidence")
    if f["type"] == "fully_allowed" and ev == "report": return "Reportedly OK", TYPES["sticker_ok"]["cls"]
    if f["type"] == "fully_allowed" and ev == "none": return "Not confirmed", "bg-beni/10 text-beni border-beni/30"
    return t["short"], t["cls"]

def evidence_line(f):
    """Shows what each policy is based on. Listings without an "evidence" value show nothing."""
    ev = EVIDENCE.get(f.get("evidence"))
    return f'<p class="text-xs font-semibold mt-1 {ev["cls"]}">Policy source: {esc(ev["label"])}</p>' if ev else ""

def fac_card(f):
    b_text, b_cls = badge(f)
    maps = f"https://www.google.com/maps/search/?api=1&query={html.escape(f['maps'])}"
    btns = [f'<a href="{maps}" target="_blank" rel="noopener" class="px-3 py-2 rounded-full border border-sumi/20">Map</a>']
    if f.get("url"):
        btns.append(f'<a href="{esc(f["url"])}" target="_blank" rel="noopener" class="px-3 py-2 rounded-full border border-sumi/20">Official site</a>')
    if f.get("bookable"):
        btns.append(f'<a data-aff="hotel" data-q="{esc(f["name_en"])}" href="https://www.booking.com/" target="_blank" rel="sponsored noopener" class="px-3 py-2 rounded-full bg-ai text-white">Check rooms &amp; prices</a>')
    return f"""
  <article id="{f['id']}" class="scroll-mt-6 rounded-2xl bg-white border border-sumi/10 p-5">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="font-semibold text-lg leading-tight"><a href="/places/{f['id']}/" class="hover:underline underline-offset-4">{esc(f['name_en'])}</a></h3>
        <p class="font-serif text-sumi/60 text-sm mt-0.5">{esc(f['name_ja'])}</p>
      </div>
      <span class="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full border {b_cls}">{b_text}</span>
    </div>
    <p class="text-xs text-sumi/50 mt-2">{esc(f['kind'])} · {esc(f['place'])}</p>
    {evidence_line(f)}
    <p class="text-sm text-sumi/80 mt-3 leading-relaxed">{esc(f['note'])}</p>
    <div class="mt-4 flex flex-wrap gap-2 text-sm">{''.join(btns)}</div>
  </article>"""

def area_page(aid, c):
    url = f"{SITE_URL}/{aid}/"
    facs = [f for f in FAC if f["area"] == aid]
    order = {"fully_allowed": 0, "sticker_ok": 1, "private_onsen": 2}
    facs.sort(key=lambda f: order[f["type"]])
    q = esc(AREA_LABEL[aid])
    stays_city = {"tokyo":"tokyo","osaka":"osaka","kyoto":"kyoto","hakuba":"hakuba","hokkaido":"sapporo"}.get(aid)
    stays_cta = (f"""  <section class="pt-6">
    <a href="https://stays.japantravellabs.com/{stays_city}/?ref=inked-onsen" target="_blank" rel="noopener" class="block rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki text-sm">🛏️ <strong>Where to stay nearby</strong><br><span class="text-sumi/60">Tattoo-friendly hotels, capsules and saunas in {stays_city.capitalize()} — on our sister site Tattoo-Friendly Stays.</span></a>
  </section>
""" if stays_city else "")
    search_q = {"tokyo":"Tokyo","hakone":"Hakone","fuji":"Fujikawaguchiko","kyoto":"Kyoto","osaka":"Osaka",
                "takayama":"Takayama","hakuba":"Hakuba","beppu":"Beppu","hokkaido":"Noboribetsu"}[aid]
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage",
              "mainEntity": [{"@type": "Question", "name": qq, "acceptedAnswer": {"@type": "Answer", "text": aa}} for qq, aa in c["faq"]]}
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL + "/"},
        {"@type": "ListItem", "position": 2, "name": AREA_LABEL[aid], "item": url}]}
    jsonld = "".join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>\n' for o in (faq_ld, crumbs))
    counts = {k: sum(1 for f in facs if f["type"] == k) for k in TYPES}
    others = "".join(f'<a href="/{a["id"]}/" class="px-3 py-2 rounded-full border border-sumi/20 bg-white text-sm whitespace-nowrap">{esc(a["label"])}</a>'
                     for a in AREAS if a["id"] != aid)
    s = c["strategy"]
    ski_cta = ('<section class="pt-10"><a href="https://hakubacompass.com/" target="_blank" rel="noopener" '
               'class="block rounded-2xl border border-ai/30 bg-white p-5 hover:border-ai"><p class="font-semibold">🎿 Skiing first?</p>'
               '<p class="text-sm text-sumi/70 mt-1">Hakuba Snow Compass ranks all 10 Hakuba resorts for today\'s weather — then come back for your soak.</p></a></section>'
               ) if aid == "hakuba" else ""
    season_box = ('<section class="pt-10"><h2 class="font-serif text-2xl">Year-end &amp; New Year 2026–27</h2>'
                  '<ul class="list-disc pl-5 mt-3 space-y-2 text-[15px] leading-relaxed text-sumi/85">'
                  + "".join(f"<li>{i}</li>" for i in c["season"]) +
                  '</ul><p class="text-xs text-sumi/50 mt-2">From notices checked on 14 December 2026. Other places may also change hours, so check before you go.</p></section>\n'
                  ) if c.get("season") else ""
    body = f"""
<header class="seigaiha text-washi">
  <div class="max-w-3xl mx-auto px-5 pt-6 pb-10">
    <nav class="text-xs text-washi/60"><a href="/" class="underline">Inked Onsen Japan</a> / {q}</nav>
    <h1 class="font-serif text-3xl sm:text-4xl leading-tight mt-6">{esc(c['h1'])}</h1>
    <p class="mt-4 text-washi/80 text-[15px] leading-relaxed">{esc(c['hero'])}</p>
    <div class="mt-6 flex gap-2 flex-wrap text-xs">
      <span class="px-3 py-1.5 rounded-full bg-matcha/30">{sum(badge(f)[0] == "Fully allowed" for f in facs)} fully allowed</span>
      <span class="px-3 py-1.5 rounded-full bg-hinoki/20">{sum(badge(f)[0] in ("Reportedly OK", "Not confirmed") for f in facs)} reported or unconfirmed</span>
      <span class="px-3 py-1.5 rounded-full bg-hinoki/30">{counts['sticker_ok']} cover required</span>
      <span class="px-3 py-1.5 rounded-full bg-ai/40">{counts['private_onsen']} private onsen</span>
    </div>
  </div>
</header>
<div class="bg-beni/10 border-b border-beni/20">
  <p class="max-w-3xl mx-auto px-5 py-3 text-[13px] text-beni leading-snug"><strong>Policies change.</strong> Compiled from public sources (last reviewed <span data-verified>November 2026</span>). Always check the official website before you visit.</p>
</div>
<main class="max-w-3xl mx-auto px-5">
  <section class="pt-8 space-y-4 text-[15px] leading-relaxed text-sumi/85">
    {''.join(f'<p>{p}</p>' for p in c['intro'])}
  </section>

  <section class="pt-10">
    <h2 class="font-serif text-2xl">Your best strategy</h2>
    <div class="mt-4 grid gap-3">
      <div class="rounded-xl border border-hinoki/40 bg-white p-4"><p class="font-semibold text-sm">Small tattoo you can cover</p><p class="text-sm text-sumi/70 mt-1">{esc(s['small'])}</p></div>
      <div class="rounded-xl border border-matcha/30 bg-white p-4"><p class="font-semibold text-sm">Medium / large / many tattoos</p><p class="text-sm text-sumi/70 mt-1">{esc(s['large'])}</p></div>
      <div class="rounded-xl border border-ai/30 bg-white p-4"><p class="font-semibold text-sm">Want zero stress?</p><p class="text-sm text-sumi/70 mt-1">{esc(s['private'])}</p></div>
    </div>
    <a href="/#check" class="inline-block mt-3 text-sm text-ai underline underline-offset-4">Not sure? Take the 10-second tattoo check →</a>
  </section>

  <section class="pt-10">
    <h2 class="font-serif text-2xl">Tattoo-friendly baths in {q}</h2>
    <div class="mt-4 grid gap-4">{''.join(fac_card(f) for f in facs)}</div>
  </section>

  <section class="pt-10">
    <div class="rounded-2xl bg-sumi text-washi p-6">
      <p class="text-hinoki text-xs tracking-widest uppercase">Stay with a private bath</p>
      <p class="font-serif text-xl mt-1">Ryokan &amp; hotels with private onsen in {q}</p>
      <p class="text-washi/70 text-sm mt-2">Filter for "private bath" or "hot spring bath in room" — the most reliable way to soak with any tattoo.</p>
      <div class="mt-4 flex flex-wrap gap-2 text-sm">
        <a data-only="booking" data-aff="booking" data-q="{search_q}" href="https://www.booking.com/" target="_blank" rel="sponsored noopener" class="px-4 py-2.5 rounded-full bg-hinoki text-sumi font-semibold">Booking.com</a>
        <a data-aff="agoda" data-q="{search_q}" href="https://www.agoda.com/" target="_blank" rel="sponsored noopener" class="px-4 py-2.5 rounded-full border border-washi/30">Agoda</a>
        <a data-aff="klook" data-q="{search_q}" href="https://www.klook.com/" target="_blank" rel="sponsored noopener" class="px-4 py-2.5 rounded-full border border-washi/30">Onsen tours (Klook)</a>
      </div>
    </div>
  </section>

{season_box}{stays_cta}{ski_cta}
  <section class="pt-10">
    <h2 class="font-serif text-2xl">Getting there &amp; tips</h2>
    <p class="mt-3 text-[15px] leading-relaxed text-sumi/85">{esc(c['access'])}</p>
    <div class="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
      <a data-link="tattooSticker" data-amazon href="https://www.amazon.com/" target="_blank" rel="sponsored noopener" class="rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">🩹 <strong>Waterproof cover patches</strong><br><span class="text-sumi/60">Bring them from home — hard to find locally.</span></a>
      <a href="/#etiquette" class="rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">♨️ <strong>Etiquette checklist</strong><br><span class="text-sumi/60">10 rules every first-timer should know.</span></a>
      <a data-aff="klooksearch" data-q="{esc(c['transport'][1])}" href="https://www.klook.com/" target="_blank" rel="sponsored noopener" class="rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">🚆 <strong>{esc(c['transport'][0])}</strong><br><span class="text-sumi/60">Book transport in advance and skip the ticket queues.</span></a>
      <a data-link="esim" href="https://www.klook.com/" target="_blank" rel="sponsored noopener" class="rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">📶 <strong>Japan eSIM / pocket Wi-Fi</strong><br><span class="text-sumi/60">Maps, translation and these phrase cards — online from landing.</span></a>
    </div>
  </section>

  <section class="pt-10">
    <h2 class="font-serif text-2xl">FAQ</h2>
    <div class="mt-4 divide-y divide-sumi/10 rounded-2xl bg-white border border-sumi/10">
      {''.join(f'<details class="p-4"><summary class="font-semibold cursor-pointer">{esc(qq)}</summary><p class="text-sm text-sumi/75 mt-2 leading-relaxed">{esc(aa)}</p></details>' for qq, aa in c['faq'])}
    </div>
  </section>

  <section class="pt-10">
    <div class="rounded-2xl border border-beni/30 bg-beni/5 p-5">
      <p class="font-semibold">At the front desk?</p>
      <p class="text-sm text-sumi/70 mt-1">Open full-screen Japanese cards — "Can I enter with tattoos?", "I'd like a private bath" and more.</p>
      <a href="/#phrases" class="inline-block mt-3 px-4 py-2 rounded-full bg-beni text-white text-sm font-semibold">Open 日本語 cards</a>
    </div>
  </section>

  <section class="pt-10">
    <h2 class="font-serif text-xl">Before you go</h2>
    <div class="mt-3 grid gap-3">{''.join(f'<a href="/guides/{g["slug"]}/" class="block rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">{g["emoji"]} <strong>{esc(g["title"])}</strong></a>' for g in GUIDES)}</div>
  </section>

  <section class="pt-10">
    <h2 class="font-serif text-xl">More area guides</h2>
    <div class="mt-3 flex flex-wrap gap-2">{others}</div>
  </section>
</main>
"""
    return page_head(c["title"], c["meta"], url, jsonld, aid) + body + FOOT.format(year=date.today().year)

def guide_page(g):
    url = f"{SITE_URL}/guides/{g['slug']}/"
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage",
              "mainEntity": [{"@type": "Question", "name": qq, "acceptedAnswer": {"@type": "Answer", "text": aa}} for qq, aa in g["faq"]]}
    art_ld = {"@context": "https://schema.org", "@type": "Article", "headline": g["title"], "description": g["meta"],
              "dateModified": date.today().isoformat(), "mainEntityOfPage": url,
              "publisher": {"@type": "Organization", "name": "Inked Onsen Japan"}}
    jsonld = "".join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>\n' for o in (art_ld, faq_ld))
    secs = "".join(f'<section class="pt-8"><h2 class="font-serif text-2xl">{esc(h)}</h2><div class="mt-3 space-y-3 text-[15px] leading-relaxed text-sumi/85">{b}</div></section>' for h, b in g["body"])
    area_links = "".join(f'<a href="/{a}/" class="px-3 py-2 rounded-full border border-sumi/20 bg-white text-sm">{esc(AREA_LABEL[a])}</a>' for a in g.get("areas", []))
    gear = ('<a data-link="tattooSticker" data-amazon href="https://www.amazon.com/" target="_blank" rel="sponsored noopener" '
            'class="block mt-8 rounded-2xl bg-white border border-sumi/10 p-5 hover:border-hinoki">🩹 <strong>Waterproof tattoo cover patches</strong>'
            '<br><span class="text-sm text-sumi/60">Skin-tone, sweat-proof — pack spares.</span></a>') if g.get("gear") else ""
    others = "".join(f'<a href="/guides/{o["slug"]}/" class="block rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">{o["emoji"]} <strong>{esc(o["title"])}</strong></a>'
                     for o in GUIDES if o["slug"] != g["slug"])
    body = f"""
<header class="seigaiha text-washi">
  <div class="max-w-3xl mx-auto px-5 pt-6 pb-10">
    <nav class="text-xs text-washi/60"><a href="/" class="underline">Inked Onsen Japan</a> / Guides</nav>
    <h1 class="font-serif text-3xl sm:text-4xl leading-tight mt-6">{esc(g['h1'])}</h1>
    <p class="mt-4 text-washi/80 text-[15px] leading-relaxed">{esc(g['lead'])}</p>
  </div>
</header>
<div class="bg-beni/10 border-b border-beni/20">
  <p class="max-w-3xl mx-auto px-5 py-3 text-[13px] text-beni leading-snug"><strong>Policies change.</strong> Rules differ by facility — always check the official website or ask staff before you visit.</p>
</div>
<main class="max-w-3xl mx-auto px-5">
  {secs}
  {gear}
  <section class="pt-10">
    <div class="rounded-2xl bg-sumi text-washi p-6">
      <p class="font-serif text-xl">Find a tattoo-friendly bath</p>
      <p class="text-washi/70 text-sm mt-2">Filter by area and policy, or jump to an area guide.</p>
      <div class="mt-4 flex flex-wrap gap-2 text-sm"><a href="/#finder" class="px-4 py-2.5 rounded-full bg-hinoki text-sumi font-semibold">Open the finder</a>
      <a data-aff="booking" data-q="Japan" href="https://www.booking.com/" target="_blank" rel="sponsored noopener" class="px-4 py-2.5 rounded-full border border-washi/30">Ryokan with private baths</a></div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">{area_links}</div>
  </section>
  <section class="pt-10">
    <h2 class="font-serif text-2xl">FAQ</h2>
    <div class="mt-4 divide-y divide-sumi/10 rounded-2xl bg-white border border-sumi/10">
      {''.join(f'<details class="p-4"><summary class="font-semibold cursor-pointer">{esc(qq)}</summary><p class="text-sm text-sumi/75 mt-2 leading-relaxed">{esc(aa)}</p></details>' for qq, aa in g['faq'])}
    </div>
  </section>
  <section class="pt-10"><h2 class="font-serif text-xl">More guides</h2><div class="mt-3 grid gap-3">{others}</div></section>
</main>
"""
    return page_head(g["title"], g["meta"], url, jsonld) + body + FOOT.format(year=date.today().year)

STATIC_PAGES = {
 "about": ("About", "About Inked Onsen Japan: an independent English guide to tattoo-friendly onsen, sento and private hot springs in Japan.", """
  <p>Inked Onsen Japan is an independent, free guide for travelers who want to enjoy Japan's hot springs and bathhouses with tattoos. It is run by Japan Travel Lab, a small team based in Japan that also makes Hakuba Snow Compass and Gachapon Finder.</p>
  <h2 class="font-serif text-2xl pt-6">How we research</h2>
  <p>Listings are compiled from official facility websites, official tourism sites and recent reports from visitors. We review listings every week, re-check tattoo policies on a rolling basis, and remove or relabel places when their rules change.</p>
  <p>Tattoo policies are decided by each facility and can change without notice, and staff have the final say on the day. Please check the official website or ask before you visit.</p>
  <h2 class="font-serif text-2xl pt-6">How the site is funded</h2>
  <p>Some links are affiliate links (for example Booking.com, Agoda, Klook and Amazon). If you book or buy through them we may earn a commission at no extra cost to you. Listings are never paid for and do not depend on affiliate partnerships.</p>
  <p>We are not affiliated with any facility listed on this site.</p>
  <p class="pt-4">Spotted an error or a policy change? <a href="/contact/" class="text-ai underline">Let us know</a>.</p>"""),
 "privacy": ("Privacy Policy", "Privacy policy for Inked Onsen Japan: what data is collected, cookies from affiliate partners, and how to contact us.", """
  <p><em>Last updated: {today}</em></p>
  <h2 class="font-serif text-2xl pt-6">What we collect</h2>
  <p>This site has no user accounts and does not ask for personal information. Our hosting provider (Cloudflare) processes standard technical data such as IP addresses and request logs to deliver and secure the site.</p>
  <h2 class="font-serif text-2xl pt-6">Third-party services</h2>
  <ul class="list-disc pl-5 space-y-2">
   <li><strong>Fonts and styling:</strong> pages load fonts from Google Fonts and styles from a third-party CDN, which receive your IP address when the page loads.</li>
   <li><strong>Affiliate partners:</strong> when you click a link to Booking.com, Agoda, Klook, Amazon or similar partners, those sites may set cookies to record that you came from us. Their own privacy policies apply.</li>
   <li><strong>Email:</strong> if you email us, we use your address and message only to reply to you or to fix the site, and we don't share them.</li>
  </ul>
  <h2 class="font-serif text-2xl pt-6">Advertising (Google AdSense)</h2>
  <p>We use Google AdSense to show ads on this site. Google, as a third-party vendor, uses cookies and similar technologies to serve ads based on your prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the internet.</p>
  <p>You can opt out of personalized advertising in <a href="https://adssettings.google.com" rel="noopener" class="text-ai underline">Google Ads Settings</a>, or opt out of some third-party vendors' use of cookies for personalized advertising at <a href="https://www.aboutads.info" rel="noopener" class="text-ai underline">aboutads.info</a>. To learn how Google uses data when you use our site, see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" class="text-ai underline">How Google uses information from sites or apps that use our services</a>. Where the law requires it (for example in the EEA, UK and Switzerland), we use a consent message provided through Google's consent tools before ads are personalized.</p>
  <h2 class="font-serif text-2xl pt-6">Affiliate disclosure</h2>
  <p>Some links on this site are affiliate links. As an Amazon Associate we may earn from qualifying purchases. This never changes the price you pay.</p>
  <h2 class="font-serif text-2xl pt-6">Contact</h2>
  <p>Questions about this policy? See our <a href="/contact/" class="text-ai underline">contact page</a>.</p>"""),
 "contact": ("Contact", "Contact Inked Onsen Japan by email: report a changed tattoo policy, suggest a tattoo-friendly onsen, or ask about partnerships.", """
  <p>We usually reply within a few days.</p>
  <div class="mt-6 rounded-2xl bg-white border border-sumi/10 p-6">
   <p class="font-semibold">Email us</p>
   <p class="mt-2 font-mono text-[15px]">contact.hakubasnow [at] gmail.com</p>
   <a id="mailBtn" href="#" class="inline-block mt-4 px-5 py-3 rounded-full bg-sumi text-washi font-semibold">Write an email</a>
   <p class="text-xs text-sumi/50 mt-3">This inbox is shared by our Japan Travel Lab sites (Inked Onsen, Hakuba Snow Compass, Gachapon Finder). Please mention "Inked Onsen" in the subject.</p>
  </div>
  <h2 class="font-serif text-2xl pt-8">Good reasons to write</h2>
  <ul class="list-disc pl-5 space-y-2">
   <li>A facility's tattoo policy has changed, or it has closed.</li>
   <li>You know a tattoo-friendly onsen or sento we should add.</li>
   <li>Partnerships with ryokan, tour operators and travel brands.</li>
  </ul>
  <h2 class="font-serif text-2xl pt-8">Not for bookings or emergencies</h2>
  <p>We can't help with reservations, refunds or lost property — please contact the facility or booking site directly. In an emergency in Japan, call 110 (police) or 119 (fire and ambulance).</p>
  <script>(function(){var u='contact.hakubasnow',d='gmail.com';document.getElementById('mailBtn').href='mailto:'+u+'@'+d+'?subject='+encodeURIComponent('Inked Onsen: ');})();</script>"""),
}

def static_page(slug, title, meta, inner):
    url = f"{SITE_URL}/{slug}/"
    body = f"""
<header class="seigaiha text-washi"><div class="max-w-3xl mx-auto px-5 pt-6 pb-10">
  <nav class="text-xs text-washi/60"><a href="/" class="underline">Inked Onsen Japan</a> / {esc(title)}</nav>
  <h1 class="font-serif text-3xl sm:text-4xl leading-tight mt-6">{esc(title)}</h1></div></header>
<main class="max-w-3xl mx-auto px-5 pt-8 space-y-4 text-[15px] leading-relaxed text-sumi/85">{inner.replace('{today}', date.today().strftime('%B %d, %Y'))}</main>
"""
    return page_head(title, meta, url) + body + FOOT.format(year=date.today().year)

# ---------- one page per bath: "Does X allow tattoos?" ----------
def verdict(f):
    """(short answer, explanation), worded no more strongly than the evidence allows."""
    t, ev = f["type"], f.get("evidence")
    if t == "private_onsen":
        a = "Yes, in a private bath"
        b = {"official": "The private option is the safe choice here. The details below say what the facility states about its shared baths, if it has any.",
             "none": "We found no published tattoo policy for the shared baths, so plan on a private bath."}.get(
             ev, "Guides say the shared baths may be restricted, and we found no official statement, so plan on a private bath and confirm when you book.")
    elif t == "sticker_ok":
        a, b = "Only if it is covered", "Cover stickers are required in the shared bath. Check that your tattoo is small enough to hide before you travel."
    elif ev in ("official", "tourism"):
        who = "the facility itself" if ev == "official" else "a public tourism body"
        a = "Usually yes, with conditions" if f.get("limits") else "Yes"
        b = f"This comes from {who}. " + ("Staff can still turn some guests away, so read the details below." if f.get("limits") else "Policies can change, so check the official page before you go.")
    elif ev == "report":
        a, b = "Reportedly yes", "Guides or visitors say tattoos are accepted, but we found no official statement. Ask at the desk before you pay."
    else:
        a, b = "Not confirmed", "We found no published tattoo policy. Ask at the desk before you pay, and have a second option ready."
    return a, b

ADVICE = {
    "fully_allowed": ["You should not need a cover sticker, but a patch in your bag helps if staff are unsure.",
                      "If you have large or many tattoos, visit at a quiet time and show the Japanese question below before you pay."],
    "sticker_ok": ["Put the sticker on dry skin before you undress for the bath, and carry a spare in case it peels.",
                   "If your tattoo is larger than the stickers, ask before you book or travel. Choose a private bath if staff say no."],
    "private_onsen": ["Reserve the private bath, or a room with its own bath, before you arrive if you can.",
                      "Do not count on using the shared bath unless staff have confirmed it for your tattoo."]}
ASK = {
    "fully_allowed": ("タトゥーがありますが、入浴できますか？", "Tatū ga arimasu ga, nyūyoku dekimasu ka?", "I have a tattoo. May I use the bath?"),
    "sticker_ok": ("タトゥーをシールで隠せば、入浴できますか？", "Tatū o shīru de kakuseba, nyūyoku dekimasu ka?", "If I cover my tattoo with a sticker, may I use the bath?"),
    "private_onsen": ("貸切風呂を利用できますか？タトゥーがあります。", "Kashikiri-buro o riyō dekimasu ka? Tatū ga arimasu.", "Can I use a private bath? I have a tattoo.")}

def is_indexed(f):
    """Place pages repeat the area page, so search engines get only the ones with real hand-written detail.
    Set "index": true in facilities.json after adding that detail; the rest stay reachable with noindex."""
    return bool(f.get("index"))

def place_page(f):
    url, name, aid = f"{SITE_URL}/places/{f['id']}/", f["name_en"], f["area"]
    a, b = verdict(f)
    advice = ADVICE[f["type"]]
    if f["type"] == "fully_allowed" and f.get("evidence") not in ("official", "tourism"):
        advice = ["Bring a cover patch in case staff ask for one, and show the Japanese question below before you pay."] + ["Keep a bath with a published policy nearby as your backup."]
    ja, romaji, en = ASK[f["type"]]
    q = f"Does {name} allow tattoos?"
    lds = [{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
               {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": f"{a}. {f['note']}"}}]},
           {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
               {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL + "/"},
               {"@type": "ListItem", "position": 2, "name": AREA_LABEL[aid], "item": f"{SITE_URL}/{aid}/"},
               {"@type": "ListItem", "position": 3, "name": name, "item": url}]}]
    extra = "".join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>\n' for o in lds)
    if not is_indexed(f): extra += '<meta name="robots" content="noindex, follow" />\n'
    strength = {"official": 0, "tourism": 1, "report": 2, "none": 3}
    near = sorted((o for o in FAC if o["area"] == aid and o["id"] != f["id"]),
                  key=lambda o: (o["type"] != f["type"], strength.get(o.get("evidence"), 4)))[:4]
    near_html = "".join(f'<a href="/places/{o["id"]}/" class="block rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki"><strong>{esc(o["name_en"])}</strong>'
                        f'<span class="block text-sm text-sumi/60 mt-0.5">{esc(o["place"])} · {badge(o)[0]}</span></a>' for o in near)
    btns = [f'<a href="https://www.google.com/maps/search/?api=1&query={esc(f["maps"])}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-full bg-sumi text-washi">Open in Google Maps</a>']
    if f.get("url"): btns.append(f'<a href="{esc(f["url"])}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-full border border-sumi/20 bg-white">Check the source page</a>')
    if f.get("bookable"): btns.append(f'<a data-aff="hotel" data-q="{esc(name)}" href="https://www.booking.com/" target="_blank" rel="sponsored noopener" class="px-4 py-2.5 rounded-full bg-ai text-white">Check rooms &amp; prices</a>')
    body = f"""
<header class="seigaiha text-washi"><div class="max-w-3xl mx-auto px-5 pt-6 pb-10">
  <nav class="text-xs text-washi/60"><a href="/" class="underline">Inked Onsen Japan</a> / <a href="/{aid}/" class="underline">{esc(AREA_LABEL[aid])}</a></nav>
  <h1 class="font-serif text-3xl sm:text-4xl leading-tight mt-6">{esc(q)}</h1>
  <p class="font-serif mt-3 text-washi/70"><span lang="ja">{esc(f['name_ja'])}</span> · {esc(f['kind'])} · {esc(f['place'])}</p></div></header>
<main class="max-w-3xl mx-auto px-5 text-[15px] leading-relaxed text-sumi/85">
  <section class="mt-8 rounded-2xl bg-white border border-sumi/10 p-6">
    <p class="font-serif text-2xl text-sumi">{esc(a)}</p>
    <p class="mt-2">{esc(b)}</p>
    {evidence_line(f)}
  </section>
  <section class="pt-10"><h2 class="font-serif text-2xl">What we know</h2><p class="mt-3">{esc(f['note'])}</p>
    <div class="mt-5 flex flex-wrap gap-2 text-sm">{''.join(btns)}</div></section>
  <section class="pt-10"><h2 class="font-serif text-2xl">Before you go</h2>
    <ul class="list-disc pl-5 mt-3 space-y-2">{''.join(f'<li>{esc(x)}</li>' for x in advice)}</ul></section>
  <section class="pt-10"><h2 class="font-serif text-2xl">Show this at the desk</h2>
    <div class="mt-4 rounded-2xl border border-beni/30 bg-beni/5 p-6"><p lang="ja" class="font-serif text-2xl text-sumi leading-snug">{ja}</p>
    <p class="text-sm mt-3"><em>{romaji}</em><br>{en}</p></div>
    <a href="/#phrases" class="inline-block mt-3 text-sm text-ai underline underline-offset-4">More Japanese cards for the front desk →</a></section>
  <section class="pt-10"><h2 class="font-serif text-2xl">Other listed baths in this area</h2><div class="mt-4 grid sm:grid-cols-2 gap-3">{near_html}</div>
    <a href="/{aid}/" class="inline-block mt-4 text-sm text-ai underline underline-offset-4">{esc(AREA_LABEL[aid])} area guide →</a></section>
</main>
"""
    title = f"{name}: Are Tattoos Allowed?"
    return page_head(title, f"{a}. Tattoo policy at {name} ({f['place']}), what it is based on, and a Japanese question to show staff.", url, extra, aid) + body + FOOT.format(year=date.today().year)

def compile_css():
    """Compile Tailwind to a small static file. If npm is unavailable, pages keep the slower CDN script and still work."""
    theme = open(os.path.join(HERE, "tailwind-theme.js"), encoding="utf-8").read()
    with tempfile.TemporaryDirectory() as tmp:
        cfg, inp = os.path.join(tmp, "tw.config.cjs"), os.path.join(tmp, "in.css")
        content = [os.path.abspath(OUT) + "/**/*.html", os.path.abspath(OUT) + "/assets/*.js"]
        open(cfg, "w", encoding="utf-8").write("const tailwind = {};\n" + theme + f"\nmodule.exports = {{content: {json.dumps(content)}, ...tailwind.config}};\n")
        open(inp, "w").write("@tailwind base;@tailwind components;@tailwind utilities;")
        css = os.path.join(OUT, "assets", "tw.css")
        try:
            subprocess.run(["npx", "--yes", "tailwindcss@3.4.17", "-c", cfg, "-i", inp, "-o", css, "--minify"], check=True, capture_output=True, text=True, timeout=240)
        except Exception as ex:
            print("! Tailwind compile failed, keeping the CDN script:", str(getattr(ex, "stderr", "") or ex)[-300:]); return
    if os.path.getsize(css) < 5000: raise SystemExit("tw.css looks too small")
    for p in glob.glob(os.path.join(OUT, "**", "*.html"), recursive=True):
        h = open(p, encoding="utf-8").read()
        h = h.replace('<script src="https://cdn.tailwindcss.com"></script>', '<link rel="stylesheet" href="/assets/tw.css" />')
        h = h.replace('<script src="/assets/tailwind-theme.js"></script>\n', "")
        h = re.sub(r"<script>\s*tailwind\.config = .*?</script>\n?", "", h, flags=re.S)
        open(p, "w", encoding="utf-8").write(h)

def page_dates(pages, store):
    """Real "last changed" date per URL for the sitemap. The date moves only when the page text changes,
    not on every rebuild (Google ignores <lastmod> when it is always today). pages: {url: html}."""
    import hashlib
    from datetime import datetime, timedelta, timezone
    today = datetime.now(timezone(timedelta(hours=9))).date().isoformat()
    try:
        with open(store, encoding="utf-8") as fh: old = json.load(fh)
    except (OSError, ValueError):
        old = {}
    new = {}
    for url, h in pages.items():
        main = re.search(r"<main.*</main>", h, re.S)
        text = re.sub(r"<script.*?</script>|<[^>]+>", " ", main[0] if main else h, flags=re.S)
        text = re.sub(r"\d{4}-\d\d-\d\d|(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}", "", text)
        digest = hashlib.sha1(" ".join(text.split()).encode()).hexdigest()[:12]
        prev = old.get(url, {})
        new[url] = {"hash": digest, "date": prev["date"] if prev.get("hash") == digest else today}
    with open(store, "w", encoding="utf-8") as fh: json.dump(new, fh, indent=1, sort_keys=True)
    return {u: v["date"] for u, v in new.items()}


def main():
    if os.path.exists(OUT): shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, "assets"))
    shutil.copy(os.path.join(HERE, "config.js"), os.path.join(OUT, "assets", "config.js"))
    for n in ("tailwind-theme.js", "site.css"):
        shutil.copy(os.path.join(HERE, n), os.path.join(OUT, "assets", n))
    with open(os.path.join(OUT, "assets", "data.js"), "w", encoding="utf-8") as fh:
        fh.write("// 自動生成ファイル（編集は src/facilities.json で）\n")
        for k in ("AREAS", "TYPES", "EVIDENCE", "FACILITIES"):
            fh.write(f"const {k} = {json.dumps(data[k], ensure_ascii=False, indent=1)};\n")
    shutil.copytree(os.path.join(HERE, "og"), os.path.join(OUT, "assets", "og"))
    # home
    links = "\n".join(
        f'    <a href="/{a["id"]}/" class="rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki"><span class="block font-semibold">{esc(a["label"])}</span>'
        f'<span class="block text-xs text-sumi/50 mt-1">{sum(1 for f in FAC if f["area"]==a["id"])} places →</span></a>' for a in AREAS)
    home = open(os.path.join(HERE, "index.template.html"), encoding="utf-8").read()
    glinks = "\n".join(f'    <a href="/guides/{g["slug"]}/" class="rounded-xl bg-white border border-sumi/10 p-4 hover:border-hinoki">{g["emoji"]} <strong>{esc(g["title"])}</strong></a>' for g in GUIDES)
    home = home.replace("{{SITE_URL}}", SITE_URL).replace("{{AREA_GUIDE_LINKS}}", links).replace("{{GUIDE_LINKS}}", glinks)
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(home)
    # areas
    for aid, c in AREAS_CONTENT.items():
        os.makedirs(os.path.join(OUT, aid))
        open(os.path.join(OUT, aid, "index.html"), "w", encoding="utf-8").write(area_page(aid, c))
    for f in FAC:
        if f.get("evidence") not in EVIDENCE: print(f"! {f['id']}: add \"evidence\" (official / tourism / report / none) in facilities.json")
        d = os.path.join(OUT, "places", f["id"]); os.makedirs(d)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(place_page(f))
    for g in GUIDES:
        d = os.path.join(OUT, "guides", g["slug"]); os.makedirs(d)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(guide_page(g))
    for slug, (t, m, inner) in STATIC_PAGES.items():
        os.makedirs(os.path.join(OUT, slug))
        open(os.path.join(OUT, slug, "index.html"), "w", encoding="utf-8").write(static_page(slug, t, m, inner))
    # 404, sitemap, robots
    open(os.path.join(OUT, "404.html"), "w", encoding="utf-8").write(
        page_head("Page not found", "Page not found", SITE_URL + "/", '<meta name="robots" content="noindex" />') +
        '<main class="max-w-3xl mx-auto px-5 py-24 text-center"><p class="font-serif text-3xl">Page not found</p>'
        '<a href="/" class="inline-block mt-6 px-5 py-3 rounded-full bg-sumi text-washi">Back to the finder</a></main>' + FOOT.format(year=date.today().year))
    urls = [SITE_URL + "/"] + [f"{SITE_URL}/{aid}/" for aid in AREAS_CONTENT] + [f"{SITE_URL}/guides/{g['slug']}/" for g in GUIDES] + [f"{SITE_URL}/places/{f['id']}/" for f in FAC if is_indexed(f)] + [f"{SITE_URL}/{s}/" for s in STATIC_PAGES]
    dates = page_dates({u: open(os.path.join(OUT, u[len(SITE_URL):].strip("/"), "index.html"), encoding="utf-8").read() for u in urls}, os.path.join(HERE, "lastmod.json"))
    open(os.path.join(OUT, "7f3c9a41d2e84b6fa05c1be87d60f392.txt"), "w").write("7f3c9a41d2e84b6fa05c1be87d60f392\n")  # IndexNow key (public by design)
    open(os.path.join(OUT, "sitemap.xml"), "w").write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        "".join(f"  <url><loc>{u}</loc><lastmod>{dates[u]}</lastmod></url>\n" for u in urls) + "</urlset>\n")
    open(os.path.join(OUT, "ads.txt"), "w").write("google.com, pub-5430601809748856, DIRECT, f08c47fec0942fa0\n")
    open(os.path.join(OUT, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}/sitemap.xml\n")
    compile_css()
    print(f"built {len(urls)} pages -> {os.path.abspath(OUT)}  (SITE_URL={SITE_URL})")

if __name__ == "__main__":
    main()
