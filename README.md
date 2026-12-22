# System-dev-kenshu-Mock
システム開発研修のモックアップ

設備保全記録システムの画面モック（Vite + React + TypeScript）。データはすべて架空で、保存はしません。
仕様は [SPEC.md](SPEC.md)、引き渡しの経緯は [HANDOFF.md](HANDOFF.md) を参照。

## 動かし方

```sh
npm install
PLAYWRIGHT_BROWSERS_PATH=0 npx playwright install chromium   # テストを動かす場合のみ
npm run dev                        # http://localhost:5173/
npm run build                      # dist/ に出力
npm test                           # SPEC.md 6章のチェックリストと、各画面の撮影
```

ブラウザは `PLAYWRIGHT_BROWSERS_PATH=0` により node_modules の中に入る。テストのときは playwright.config.ts が同じ指定をするので、毎回付ける必要はない。

## 画面と元のソース

| URL | 画面 | 実装 | 元のソース |
|---|---|---|---|
| `/` | 画面の一覧 | `src/pages/Top.tsx` | なし |
| `/field` | 現場アプリ：毎朝の点検 | `src/pages/Field.tsx` | `source/Main.dc.html` |
| `/search` | 過去事例の検索 | `src/pages/Search.tsx` | `source/Search.dc.html` |
| `/record` | 故障・修理の記録 | `src/pages/Record.tsx` | `source/Record.dc.html` |
| `/leader` | 点検の実施状況 | `src/pages/Leader.tsx` | `source/Leader.dc.html` |
| `/manager` | 工場横断の集計 | `src/pages/Manager.tsx` | `source/Manager.dc.html` |
| `/import` | Excelの取り込み | `src/pages/Import.tsx` | `source/Import.dc.html` |

仮のデータは `src/data/`、共通の色と全体のスタイルは `src/styles/tokens.css` にある。

## 正解の画像との見比べ

`npm test` を実行すると `shots/` に各画面が撮影される。`screenshots/` の正解と並べた画像や差分は次で作れる（Python と Pillow が必要）。

```sh
python tools/compare.py 02_search   # shots/compare_02_search.png（左が正解、右が撮影）
python tools/diff.py 02_search      # shots/diff_02_search.png（違う画素を白で表示）
```
