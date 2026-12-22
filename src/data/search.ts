/** 過去の故障・修理の事例（source/Search.dc.html の data） */
export type Case = {
  id: string;
  date: string;
  code: string;
  eqName: string;
  cat: string;
  symptom: string;
  cause: string;
  action: string;
  stop: string;
  parts: string;
  who: string;
  src: 'アプリ' | 'Excel移行';
};

export const CASES: Case[] = [
  { id: 'r1', date: '2026/11/18', code: 'PR-201', eqName: 'PR-201 プレス機 1号', cat: '異音', symptom: '下降時にキーンという高い音', cause: '油圧ポンプの吸込みフィルタの目詰まり', action: 'フィルタを清掃・交換。作動油を規定量まで補充。', stop: '45分', parts: '吸込みフィルタ', who: '田中', src: 'アプリ' },
  { id: 'r2', date: '2026/09/02', code: 'PR-201', eqName: 'PR-201 プレス機 1号', cat: '油漏れ', symptom: 'シリンダ下部から油がにじむ', cause: 'シリンダのパッキン劣化', action: 'パッキン交換。漏れた油を清掃し、30分運転して再確認。', stop: '2時間10分', parts: 'Uパッキン', who: '鈴木', src: 'Excel移行' },
  { id: 'r3', date: '2026/06/21', code: 'PR-202', eqName: 'PR-202 プレス機 2号', cat: '異音', symptom: 'モーターからうなり音', cause: 'モーター軸受の摩耗', action: '軸受を交換。振動値を測定し基準内を確認。', stop: '3時間', parts: '軸受 6205', who: '田中', src: 'Excel移行' },
  { id: 'r4', date: '2026/05/12', code: 'CN-210', eqName: 'CN-210 NC旋盤 A', cat: '動作不良', symptom: 'チャックが閉じきらない', cause: 'チャック用ソレノイドバルブの作動不良', action: 'ソレノイドバルブを交換。', stop: '1時間30分', parts: 'ソレノイドバルブ', who: '高橋', src: 'Excel移行' },
  { id: 'r5', date: '2026/03/30', code: 'PR-201', eqName: 'PR-201 プレス機 1号', cat: '異音', symptom: '上昇時にカタカタ音', cause: 'ガイドのボルトの緩み', action: 'ボルトを規定トルクで締め直し。', stop: '20分', parts: 'なし', who: '鈴木', src: 'Excel移行' },
  { id: 'r6', date: '2026/02/08', code: 'CV-230', eqName: 'CV-230 搬送コンベア', cat: '停止', symptom: '運転中に突然停止', cause: 'モーターの過負荷（ベルトの蛇行で負荷増）', action: 'ベルトの張りと位置を調整。過負荷リレーを復帰。', stop: '1時間', parts: 'なし', who: '高橋', src: 'Excel移行' },
  { id: 'r7', date: '2025/12/15', code: 'CN-210', eqName: 'CN-210 NC旋盤 A', cat: '温度異常', symptom: '主軸の温度が高い警告', cause: '冷却ファンの故障', action: '冷却ファンを交換。', stop: '2時間', parts: '冷却ファン', who: '田中', src: 'Excel移行' },
  { id: 'r8', date: '2025/10/03', code: 'PR-202', eqName: 'PR-202 プレス機 2号', cat: '油漏れ', symptom: '配管の継手から油漏れ', cause: '継手の締め付け不足', action: '継手を締め直し、シールテープを巻き直し。', stop: '40分', parts: 'シールテープ', who: '鈴木', src: 'Excel移行' },
];
