import { useState } from 'react';
import { Link } from 'react-router';
import { PcPage } from '../components/PcHeader';
import { usePageTitle } from '../components/usePageTitle';
import { ALERTS, STATUS_ROWS, type EquipmentStatus } from '../data/leader';
import { css } from '../styles/css';

const cardStyle = { background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '6px' } as const;
const thStyle = { textAlign: 'left', padding: '11px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' } as const;
const tdStyle = { padding: '11px 14px', borderBottom: '1px solid #EEF0EE' } as const;

/** 状態のバッジの見た目（source/ の表のとおり） */
const BADGE: Record<EquipmentStatus, string> = {
  正常: 'font-size: 12px; padding: 3px 10px; border-radius: 10px; background: #E7F1EE; color: #0A4D42',
  異常あり: 'font-size: 12px; padding: 3px 10px; border-radius: 10px; background: #FFF1EA; color: #9A3412; font-weight: 700',
  未点検: 'font-size: 12px; padding: 3px 10px; border-radius: 10px; background: #F4F5F3; color: #5B6663; border: 1px solid #C9D1CE',
  '未送信（圏外）': 'font-size: 12px; padding: 3px 10px; border-radius: 10px; background: #FDF6E3; color: #6B4E0B; border: 1px solid #E8D49A',
};

/** 点検の実施状況（班長）（source/Leader.dc.html） */
export default function Leader() {
  usePageTitle('点検の実施状況（班長）');
  // 保全課に依頼したかどうか（もう一度押すと戻る）
  const [req, setReq] = useState<Record<string, boolean>>({});

  return (
    <PcPage active="/leader" user="第1工場 ライン3 班長 山本">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h1 style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>今朝の点検（ライン3）</h1>
          <p style={{ margin: '0', fontSize: '14px', color: '#5B6663' }}>12月21日（月） 8:42 時点 ／ 圏外で記録された分は、Wi-Fi圏に入りしだい反映されます</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        <div style={cardStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>点検済み</span><span style={{ fontSize: '32px', fontWeight: '700' }}>18 <span style={{ fontSize: '16px', fontWeight: '400', color: '#5B6663' }}>/ 30 台</span></span></div>
        <div style={{ ...cardStyle, background: '#FFF1EA', border: '1px solid #F0C8B4' }}><span style={{ fontSize: '13px', color: '#9A3412' }}>異常あり</span><span style={{ fontSize: '32px', fontWeight: '700', color: '#9A3412' }}>2 <span style={{ fontSize: '16px', fontWeight: '400' }}>台</span></span></div>
        <div style={cardStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>未点検</span><span style={{ fontSize: '32px', fontWeight: '700' }}>12 <span style={{ fontSize: '16px', fontWeight: '400', color: '#5B6663' }}>台</span></span></div>
        <div style={cardStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>1台あたりの点検時間</span><span style={{ fontSize: '32px', fontWeight: '700' }}>52 <span style={{ fontSize: '16px', fontWeight: '400', color: '#5B6663' }}>秒（平均）</span></span></div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 360px', minWidth: '0', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>異常の報告</h2>
          {ALERTS.map((a) => {
            const done = !!req[a.id];
            return (
              <div key={a.id} style={{ border: '1px solid #F0C8B4', borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '12px', color: '#5B6663' }}><span>{a.time} ／ {a.who}</span><span>{a.code}</span></div>
                <div style={{ fontSize: '15px', fontWeight: '500' }}>{a.eq}：{a.item}</div>
                <div style={{ fontSize: '13px', color: '#9A3412' }}>メモ「{a.memo}」</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  <button
                    onClick={() => setReq({ ...req, [a.id]: !done })}
                    aria-pressed={done}
                    style={css('height: 40px; padding: 0 16px; border-radius: 8px; font-size: 13px; cursor: pointer; ' + (done ? 'background: #E7F1EE; color: #0A4D42; border: 1px solid #9FCFC0' : 'background: #C2410C; color: #FFFFFF; border: none; font-weight: 700'))}
                  >
                    {done ? '保全課に依頼済み' : '保全課に点検を依頼'}
                  </button>
                  <Link to="/search" style={{ fontSize: '13px' }}>似た過去事例を見る</Link>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ flex: '999 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>設備ごとの状況</h2>
          <div style={{ overflowX: 'auto', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px' }}>
            <table className="t" style={{ width: '100%', minWidth: '560px', fontSize: '13px' }}>
              <thead>
                <tr>
                  <th scope="col" style={{ ...thStyle, width: '16%' }}>設備番号</th>
                  <th scope="col" style={{ ...thStyle, width: '26%' }}>設備</th>
                  <th scope="col" style={{ ...thStyle, width: '18%' }}>状態</th>
                  <th scope="col" style={{ ...thStyle, width: '20%' }}>点検者</th>
                  <th scope="col" style={{ ...thStyle, width: '20%' }}>時刻</th>
                </tr>
              </thead>
              <tbody>
                {STATUS_ROWS.map((r) => (
                  <tr key={r.code}>
                    <td style={tdStyle}>{r.code}</td>
                    <td style={tdStyle}>{r.name}</td>
                    <td style={tdStyle}><span style={css(BADGE[r.status])}>{r.status}</span></td>
                    <td style={tdStyle}>{r.who}</td>
                    <td style={tdStyle}>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: '12px', color: '#5B6663' }}>ほか24台は正常。表は異常・未点検を上に並べています。</div>
        </div>
      </div>
    </PcPage>
  );
}
