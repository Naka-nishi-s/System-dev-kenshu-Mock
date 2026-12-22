/** 故障・修理の記録画面で「似た過去事例」に出す事例（source/Record.dc.html の past） */
export const PAST_CASES = [
  { id: 'r1', date: '2026/11/18', code: 'PR-201', cat: '異音', symptom: '下降時にキーンという高い音', cause: '油圧ポンプの吸込みフィルタの目詰まり', action: 'フィルタを清掃・交換。作動油を補充。' },
  { id: 'r5', date: '2026/03/30', code: 'PR-201', cat: '異音', symptom: '上昇時にカタカタ音', cause: 'ガイドのボルトの緩み', action: 'ボルトを規定トルクで締め直し。' },
  { id: 'r2', date: '2026/09/02', code: 'PR-201', cat: '油漏れ', symptom: 'シリンダ下部から油がにじむ', cause: 'シリンダのパッキン劣化', action: 'パッキン交換。' },
  { id: 'r3', date: '2026/06/21', code: 'PR-202', cat: '異音', symptom: 'モーターからうなり音', cause: 'モーター軸受の摩耗', action: '軸受を交換。' },
  { id: 'r8', date: '2025/10/03', code: 'PR-202', cat: '油漏れ', symptom: '配管の継手から油漏れ', cause: '継手の締め付け不足', action: '継手を締め直し。' },
  { id: 'r4', date: '2026/05/12', code: 'CN-210', cat: '動作不良', symptom: 'チャックが閉じきらない', cause: 'ソレノイドバルブの作動不良', action: 'ソレノイドバルブを交換。' },
  { id: 'r7', date: '2025/12/15', code: 'CN-210', cat: '温度異常', symptom: '主軸の温度が高い警告', cause: '冷却ファンの故障', action: '冷却ファンを交換。' },
  { id: 'r6', date: '2026/02/08', code: 'CV-230', cat: '停止', symptom: '運転中に突然停止', cause: 'ベルトの蛇行による過負荷', action: 'ベルトを調整し、リレーを復帰。' },
];
