# Inked Onsen Japan

訪日客向け「タトゥーOK温泉・銭湯」検索サイト。

- `site/` … 公開されるファイル一式（Cloudflare Pages の出力ディレクトリ）
- `src/` … データと生成スクリプト
  - `src/config.js` … アフィリエイトID・リンク設定（**ここだけ編集すればOK**）
  - `src/facilities.json` … 施設データ
  - `src/areas.py` … エリア別ページの本文
  - `src/build.py` … `python3 src/build.py` で `site/` を再生成

config.js を直したら `python3 src/build.py` を実行してから push してください（site/assets/config.js にコピーされます）。
