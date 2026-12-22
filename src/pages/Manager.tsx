import { useState } from 'react';
import { Link } from 'react-router';
import { PcPage } from '../components/PcHeader';
import { usePageTitle } from '../components/usePageTitle';
import { BAR_MAX, D, MONTHS } from '../data/manager';
import { css } from '../styles/css';

const kpiStyle = { background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '6px' } as const;
const thStyle = { textAlign: 'right', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500', fontSize: '13px' } as const;
const rowThStyle = { textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #EEF0EE', fontWeight: '500' } as const;
const tdStyle = { textAlign: 'right', padding: '12px 14px', borderBottom: '1px solid #EEF0EE' } as const;
const footStyle = { textAlign: 'right', padding: '12px 14px', fontWeight: '700' } as const;

/** 工場横断の集計（保全課長）（source/Manager.dc.html） */
export default function Manager() {
  usePageTitle('工場横断の集計（保全課長）');
  const [m, setM] = useState<keyof typeof D>('12');
  const d = D[m];
  const factories = [
    { name: '第1工場', count: 120, v: d.f1 },
    { name: '第2工場', count: 100, v: d.f2 },
    { name: '第3工場', count: 80, v: d.f3 },
  ];

  return (
    <PcPage active="/manager" user="保全課長 小林">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h1 style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>全工場の点検・故障の集計</h1>
          <p style={{ margin: '0', fontSize: '14px', color: '#5B6663' }}>記録から自動で集計しています。月末の手作業による集計は不要です。</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {MONTHS.map((mo) => (
            <button
              key={mo.id}
              onClick={() => setM(mo.id)}
              aria-pressed={m === mo.id}
              style={css('height: 40px; padding: 0 14px; border-radius: 8px; font-size: 13px; cursor: pointer; ' + (m === mo.id ? 'background: #0F6B5C; color: #FFFFFF; border: 1px solid #0F6B5C' : 'background: #FFFFFF; color: #1C2321; border: 1px solid #C9D1CE'))}
            >
              {mo.label}
            </button>
          ))}
          {/* 見た目だけ（押しても何もしない） */}
          <button style={{ height: '40px', padding: '0 16px', border: '1px solid #C9D1CE', borderRadius: '8px', background: '#FFFFFF', fontSize: '13px', cursor: 'pointer' }}>Excelに出力</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        <div style={kpiStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>点検の実施率</span><span style={{ fontSize: '32px', fontWeight: '700' }}>{d.k.rate}</span></div>
        <div style={kpiStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>点検で見つけた異常</span><span style={{ fontSize: '32px', fontWeight: '700' }}>{d.k.abn}</span></div>
        <div style={kpiStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>故障の件数</span><span style={{ fontSize: '32px', fontWeight: '700' }}>{d.k.fail}</span></div>
        <div style={kpiStyle}><span style={{ fontSize: '13px', color: '#5B6663' }}>突発故障によるライン停止</span><span style={{ fontSize: '32px', fontWeight: '700' }}>{d.k.stop}</span></div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: '999 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>工場別</h2>
          <div style={{ overflowX: 'auto', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px' }}>
            <table className="t" style={{ width: '100%', minWidth: '560px', fontSize: '14px' }}>
              <thead>
                <tr>
                  <th scope="col" style={{ ...thStyle, width: '20%', textAlign: 'left' }}>工場</th>
                  <th scope="col" style={{ ...thStyle, width: '14%' }}>設備数</th>
                  <th scope="col" style={{ ...thStyle, width: '18%' }}>点検実施率</th>
                  <th scope="col" style={{ ...thStyle, width: '16%' }}>異常</th>
                  <th scope="col" style={{ ...thStyle, width: '14%' }}>故障</th>
                  <th scope="col" style={{ ...thStyle, width: '18%' }}>停止時間</th>
                </tr>
              </thead>
              <tbody>
                {factories.map((f) => (
                  <tr key={f.name}>
                    <th scope="row" style={rowThStyle}>{f.name}</th>
                    <td style={tdStyle}>{f.count}</td>
                    <td style={tdStyle}>{f.v.rate}</td>
                    <td style={tdStyle}>{f.v.abn}</td>
                    <td style={tdStyle}>{f.v.fail}</td>
                    <td style={tdStyle}>{f.v.stop}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: '700' }}>合計</th>
                  <td style={footStyle}>300</td>
                  <td style={footStyle}>{d.k.rate}</td>
                  <td style={footStyle}>{d.k.abn}</td>
                  <td style={footStyle}>{d.k.fail}</td>
                  <td style={footStyle}>{d.k.stop}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div style={{ fontSize: '12px', color: '#5B6663' }}>第2・第3工場の数値は、PoCでは既存の点検表Excelを取り込んで表示する想定です。</div>
        </div>

        <div style={{ flex: '1 1 340px', minWidth: '0', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>故障の症状別</h2>
          {d.bars.map(([label, n]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}><span>{label}</span><span style={{ fontWeight: '500' }}>{n} 件</span></div>
              <div style={{ height: '10px', background: '#EEF0EE', borderRadius: '5px', overflow: 'hidden' }}><div style={css('height: 100%; background: #0F6B5C; border-radius: 5px; width: ' + Math.round((n / BAR_MAX) * 100) + '%')}></div></div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #EEF0EE', paddingTop: '12px', fontSize: '13px', color: '#5B6663', lineHeight: '1.7' }}>故障が多い設備：PR-202 プレス機 2号（3件）。<Link to="/search">過去事例を見る</Link></div>
        </div>
      </div>
    </PcPage>
  );
}
