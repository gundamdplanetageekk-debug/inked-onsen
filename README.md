# Inked Onsen Japan

訪日客向け「タトゥーOK温泉・銭湯」検索サイト。

- `site/` … 公開されるファイル一式（Cloudflare Pages の出力ディレクトリ）
- `src/` … データと生成スクリプト
  - `src/config.js` … アフィリエイトID・リンク設定（**ここだけ編集すればOK**）
  - `src/facilities.json` … 施設データ
  - `src/areas.py` … エリア別ページの本文
  - `src/build.py` … `python3 src/build.py` で `site/` を再生成

config.js を直したら `python3 src/build.py` を実行してから push してください（site/assets/config.js にコピーされます）。

## Weekly growth rule
Weekly runs also ship one item from `docs/IDEAS.md`, and add new ideas to that file as they are found. Never invent facts. The live site is https://onsen.japantravellabs.com/ and the old workers.dev address redirects through worker.js (keep worker.js and the ASSETS settings in wrangler.jsonc).

## 施設データの `evidence`（方針の根拠）
`src/facilities.json` の各施設に必ず入れる。バッジと施設ページ（/places/<id>/）の文言が、この値で決まる。
- `official` 施設自身の公式な記載／`tourism` 自治体・観光協会などの記載／`report` 第三者のガイドや口コミだけ／`none` 方針が見つからない
- `official` と `tourism` の施設ページだけが検索対象（sitemap掲載）。`report` と `none` は noindex。
- 施設が断る場合がある、条件があるときは `"limits": true` も付ける。
- CSSは `build.py` が Tailwind をコンパイルして `site/assets/tw.css` に出す（npmが使えない環境では自動でCDN版に戻る）。
- SNS共有画像は `src/og/<エリアid>.jpg`（1200×630）。ないエリアは `default.jpg` を使う。
