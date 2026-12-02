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
