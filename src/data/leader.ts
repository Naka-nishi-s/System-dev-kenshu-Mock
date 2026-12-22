/** 班長の画面の仮データ（source/Leader.dc.html） */

/** 異常の報告 */
export const ALERTS = [
  { id: 'a1', time: '8:07', who: '佐藤', code: 'PR-202', eq: 'プレス機 2号', item: '異音・振動', memo: 'いつもより音が大きい' },
  { id: 'a2', time: '8:15', who: '伊藤', code: 'CN-211', eq: 'NC旋盤 B', item: '作動油の量', memo: '下限線より少し下' },
];

export type EquipmentStatus = '正常' | '異常あり' | '未点検' | '未送信（圏外）';

/** 設備ごとの状況（異常・未点検を上に並べる前の表のとおり） */
export const STATUS_ROWS: { code: string; name: string; status: EquipmentStatus; who: string; time: string }[] = [
  { code: 'PR-201', name: 'プレス機 1号', status: '正常', who: '佐藤', time: '8:05' },
  { code: 'PR-202', name: 'プレス機 2号', status: '異常あり', who: '佐藤', time: '8:07' },
  { code: 'CN-210', name: 'NC旋盤 A', status: '正常', who: '伊藤', time: '8:12' },
  { code: 'CN-211', name: 'NC旋盤 B', status: '異常あり', who: '伊藤', time: '8:15' },
  { code: 'CV-230', name: '搬送コンベア', status: '未点検', who: '—', time: '—' },
  { code: 'WD-240', name: '溶接ロボット', status: '未送信（圏外）', who: '中村', time: '8:20' },
];
