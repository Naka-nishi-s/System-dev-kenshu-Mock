/** Excelの取り込み画面の仮データ（source/Import.dc.html） */

export const STEP_LABELS = ['ファイルを選ぶ', '列の対応づけ', '確認と名寄せ', '取り込み完了'];

export const NEXT_LABELS = ['次へ：列の対応づけ', '次へ：確認と名寄せ', '取り込む', '最初に戻る'];

export const KINDS = [
  { id: 'repair', label: '故障・修理記録', sub: '担当者ごとのExcel' },
  { id: 'check', label: '点検表', sub: '工場ごとの様式' },
] as const;

export type Kind = (typeof KINDS)[number]['id'];

/** 種類ごとの「選んだファイル」 */
export const FILES: Record<Kind, { name: string; rows: string }[]> = {
  repair: [{ name: '鈴木_修理記録.xlsx', rows: '126行' }, { name: '田中_修理履歴2025.xlsx', rows: '64行' }, { name: '伊藤_故障対応.xlsx', rows: '88行' }],
  check: [{ name: '第2工場_点検表_12月.xlsx', rows: '3,100行' }, { name: '第3工場_点検表_12月.xlsx', rows: '2,480行' }],
};

/** 列の対応づけ（note: 1 は取り込む、0 は取り込まない） */
export const COLUMN_MAPS = [
  { col: '日付', field: '発生日', ex: 'R6.9.2', note: 1 },
  { col: '機械', field: '設備（名寄せして設備IDへ）', ex: '1号プレス', note: 1 },
  { col: '内容', field: '症状', ex: 'シリンダ下から油にじみ', note: 1 },
  { col: '原因', field: '原因', ex: 'パッキン劣化', note: 1 },
  { col: '対応', field: '処置', ex: 'パッキン交換', note: 1 },
  { col: '停止(h)', field: 'ライン停止（時間を分に変換）', ex: '2.2', note: 1 },
  { col: '備考', field: '取り込まない', ex: '部品は在庫あり', note: 0 },
];

/** 確認が必要な行 */
export const CHECK_ROWS = [
  { id: 'c1', file: '鈴木_修理記録.xlsx', row: 14, raw: '設備：「プレス1」', guess: 'PR-201 プレス機 1号', reason: '設備名が短い' },
  { id: 'c2', file: '鈴木_修理記録.xlsx', row: 31, raw: '症状：「ガタつき音あり、たまに止まる」', guess: '分類：異音（停止の可能性も）', reason: '分類が2つに当てはまる' },
  { id: 'c3', file: '伊藤_故障対応.xlsx', row: 7, raw: '設備：「旋盤（奥）」', guess: 'CN-211 NC旋盤 B', reason: '設備名から1台に決めきれない' },
  { id: 'c4', file: '田中_修理履歴2025.xlsx', row: 52, raw: '日付：「先週火曜」', guess: '日付不明（ファイルの更新日から推定：2025/06/10）', reason: '日付の書き方が不正' },
];

/** 「確認が必要」の件数の初期値 */
export const NEED_CHECK_TOTAL = 27;

/** 取り込みの履歴 */
export const HISTORY = [
  { name: '高橋_故障メモ.xlsx', info: '12/18 ／ 88件' },
  { name: '第2工場_点検表_11月.xlsx', info: '12/02 ／ 3,000件' },
  { name: '第3工場_点検表_11月.xlsx', info: '12/02 ／ 2,400件' },
];
