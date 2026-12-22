import { Link } from 'react-router';
import { usePageTitle } from '../components/usePageTitle';

/** トップ：画面の一覧（新規。見た目は PC画面に合わせる） */
const SCREENS = [
  { to: '/field', name: '現場アプリ', user: '作業員・若手', desc: '毎朝の点検をスマホで記録する。圏外でも記録できる' },
  { to: '/search', name: '過去事例の検索', user: '保全担当者', desc: '設備と症状で、過去の故障・修理を探す' },
  { to: '/record', name: '故障・修理の記録', user: '保全担当者', desc: '故障の内容と修理の内容を記録する' },
  { to: '/leader', name: '点検の実施状況', user: '班長', desc: '班長が今朝の点検と異常を確認する' },
  { to: '/manager', name: '工場横断の集計', user: '保全課長', desc: '保全課長が全工場の点検と故障を確認する' },
  { to: '/import', name: 'Excelの取り込み', user: '保全課', desc: '過去の修理記録や他工場の点検表を取り込む' },
];

export default function Top() {
  usePageTitle('設備保全記録システム 画面モック');
  return (
    <div style={{ minHeight: '100vh', boxSizing: 'border-box', background: '#F4F5F3', fontFamily: "'Noto Sans JP', sans-serif", color: '#1C2321' }}>
      <div style={{ background: '#1C2321', color: '#FFFFFF', padding: '14px 32px', display: 'flex', alignItems: 'center' }}>
        <div style={{ fontSize: '16px', fontWeight: '700' }}>設備保全記録</div>
      </div>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '28px 32px 40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h1 style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>設備保全記録システム 画面モック</h1>
          <p style={{ margin: '0', fontSize: '14px', color: '#5B6663' }}>研修用の試作画面です。データはすべて架空で、操作しても保存されません。</p>
        </div>
        <div className="top-grid">
          {SCREENS.map((s) => (
            <div key={s.to} style={{ background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>{s.name}</h2>
                <span style={{ fontSize: '12px', color: '#5B6663' }}>使う人：{s.user}</span>
              </div>
              <div style={{ fontSize: '14px', lineHeight: '1.7', flex: '1' }}>{s.desc}</div>
              <Link to={s.to} aria-label={`${s.name}を開く`} style={{ alignSelf: 'flex-start', height: '40px', padding: '0 16px', borderRadius: '8px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '13px', fontWeight: '700', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>開く</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
