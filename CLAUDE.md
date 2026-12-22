# CLAUDE.md — 設備保全記録システム 画面モック（研修用Webアプリ）

このリポジトリでは、研修で受講者が触る「設備保全記録システム」の画面モックを、Vercelに置ける静的なWebアプリとして作る。
**正解は `source/` の6ファイルと `screenshots/` の6枚。** 見た目・文言・仮のデータ・操作したときの動きを、できるだけそのまま再現すること。
仕様の詳細と、元のモックから変える点は `SPEC.md` にある。作業の前に必ず `SPEC.md` を最後まで読むこと。

## 技術の指定

- Vite + React + TypeScript + React Router（`createBrowserRouter`）
- サーバー・データベースなし。状態はReactのstateだけで持つ（再読み込みで初期状態に戻ってよい）
- 仮のデータは `src/data/` にTypeScriptの定数として置く（`source/` の `renderVals()` の中にある配列をそのまま移す）
- スタイルは、`source/` のインラインstyleの値（色・余白・角丸・文字サイズ）をそのまま使う。共通の色は `src/styles/tokens.css` のCSS変数にまとめてよいが、値は変えない
- フォントは Noto Sans JP（Google Fonts、`index.html` で読み込む）
- 外部のUIライブラリ（MUI、Tailwind など）は使わない。アイコンは `source/` にあるインラインSVGをそのまま使う
- Vercel用に、すべてのパスを `index.html` に返す `vercel.json` を置く

## `source/` のファイルの読み方

`source/*.dc.html` は、デザインツール用の独自形式。中身は普通のHTML・CSS・JavaScriptで、次のように読み替えればReactにそのまま移せる。

| `.dc.html` の書き方 | 意味 | Reactでは |
|---|---|---|
| `<x-dc> … </x-dc>` | 画面の本体 | コンポーネントのJSX |
| `<helmet><style>…</style></helmet>` | フォントの読み込みと全体のスタイル | `index.html` とグローバルCSS |
| `{{ name }}` | `renderVals()` が返す値の差し込み | `{name}` |
| `<sc-for list="{{ items }}" as="item">` | 繰り返し | `items.map(item => …)` |
| `<sc-if value="{{ flag }}">` | 条件つき表示 | `{flag && …}` |
| `onClick="{{ fn }}"` | クリック時の処理 | `onClick={fn}` |
| `style="{{ x.style }}"` | 状態で変わるスタイル文字列 | 同じ値をstyleオブジェクトで |
| `class Component extends DCLogic` の `state` / `setState` / `renderVals()` | 画面の状態と、表示用の値の計算 | `useState` と、レンダー内の計算 |
| `<div data-picture-slot>` | 写真を後から入れる枠 | 同じ見た目の灰色の枠のまま残す |
| `<a href="Search.dc.html">` | 画面の移動 | `<Link to="/search">`（対応は SPEC.md） |
| `canvas.json` | デザインツール上の配置。画面サイズ（`w`・`h`）の参考にだけ使う | 使わない |

## 進め方（この順で）

1. `SPEC.md` を読み、作るファイルの一覧と画面ごとの作業計画を出す（まだコードは書かない）
2. 土台を作る：Vite・ルーティング・トップページ・共通ヘッダー・`tokens.css`・`vercel.json`
3. **まず1画面だけ**作る：`/search`（過去事例の検索）
4. Playwrightでその画面を撮影し（幅1280px）、`screenshots/02_search.png` と見比べる。余白・文字サイズ・色・文言の違いを一覧にして直す。違いがなくなるまで繰り返す
5. 残りの5画面を同じやり方で作る。1画面作るごとに撮影して見比べる。現場アプリ（`/field`）は 390×844 で撮影する
6. SPEC.md の「元のモックからの変更点」を反映する
7. SPEC.md の「完了の条件」のチェックリストを、1項目ずつPlaywrightで操作して確かめる
8. `npm run build` が通ることを確かめる

## 守ること

- 文言は `source/` のとおりに書く。言い換え・要約・英語化をしない（変更点として SPEC.md に書いたものだけ変える）
- `screenshots/` は、Webフォントを読み込めない環境で撮ったもの。文字の形が少し違うのは正しい。見比べるのは、配置・余白・色・文言・表示されている要素
- 見た目を「良く」しようとして独自にデザインを足さない。迷ったら `source/` に合わせる
- 仮のデータの設備名・人名・数値はすべて架空。実在のものに置き換えない
