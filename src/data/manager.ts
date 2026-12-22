/** 工場横断の集計の月ごとの値（source/Manager.dc.html の D） */
type Factory = { rate: string; abn: string; fail: string; stop: string };

export type MonthData = {
  k: { rate: string; abn: string; fail: string; stop: string };
  f1: Factory;
  f2: Factory;
  f3: Factory;
  bars: [string, number][];
};

export const MONTHS = [
  { id: '11', label: '2026年11月' },
  { id: '12', label: '2026年12月' },
] as const;

export const D: Record<(typeof MONTHS)[number]['id'], MonthData> = {
  '11': {
    k: { rate: '96.2%', abn: '21 件', fail: '9 件', stop: '8.5 時間' },
    f1: { rate: '97.1%', abn: '9', fail: '4', stop: '3.5h' }, f2: { rate: '95.8%', abn: '7', fail: '3', stop: '3.0h' }, f3: { rate: '95.3%', abn: '5', fail: '2', stop: '2.0h' },
    bars: [['異音', 3], ['油漏れ', 2], ['動作不良', 2], ['温度異常', 1], ['停止', 1]],
  },
  '12': {
    k: { rate: '97.4%', abn: '26 件', fail: '7 件', stop: '6.0 時間' },
    f1: { rate: '98.0%', abn: '12', fail: '3', stop: '2.5h' }, f2: { rate: '97.2%', abn: '8', fail: '2', stop: '2.0h' }, f3: { rate: '96.6%', abn: '6', fail: '2', stop: '1.5h' },
    bars: [['異音', 3], ['油漏れ', 1], ['動作不良', 1], ['温度異常', 1], ['停止', 1]],
  },
};

/** 横棒の長さの基準（この件数で100%） */
export const BAR_MAX = 4;
