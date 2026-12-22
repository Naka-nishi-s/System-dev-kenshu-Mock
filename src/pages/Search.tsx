import { useState } from 'react';
import { Link } from 'react-router';
import { PcPage } from '../components/PcHeader';
import { usePageTitle } from '../components/usePageTitle';
import { CATEGORIES } from '../data/categories';
import { CASES } from '../data/search';
import { css } from '../styles/css';

/** 過去事例の検索（source/Search.dc.html） */
export default function Search() {
  usePageTitle('過去事例の検索');
  const [eq, setEq] = useState('all');
  const [kw, setKw] = useState('');
  const [cat, setCat] = useState('すべて');
  const [selId, setSelId] = useState('r1');

  // 設備・分類・キーワードの3つを同時に効かせる
  const word = kw.trim();
  const rows = CASES.filter(
    (d) =>
      (eq === 'all' || d.code === eq) &&
      (cat === 'すべて' || d.cat === cat) &&
      (!word || (d.symptom + d.cause + d.action + d.cat).indexOf(word) >= 0),
  );
  // 選んだ事例は、絞り込みで表から消えても詳細欄に残す（source/ のとおり）
  const sel = CASES.find((d) => d.id === selId) ?? null;
  const catList = ['すべて', ...CATEGORIES];

  return (
    <PcPage active="/search" user="保全課 田中">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h1 style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>過去の故障・修理を探す</h1>
          <p style={{ margin: '0', fontSize: '14px', color: '#5B6663' }}>設備と症状で絞り込むと、同じ設備・似た症状の対応がすぐ見つかります。</p>
        </div>
        <Link to="/record" style={{ height: '44px', padding: '0 20px', borderRadius: '8px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '14px', fontWeight: '700', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>＋ 故障・修理を記録する</Link>
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1 1 220px' }}>
            <label htmlFor="eqsel" style={{ fontSize: '12px', color: '#5B6663' }}>設備</label>
            <select id="eqsel" value={eq} onChange={(e) => setEq(e.target.value)} style={{ height: '44px', border: '1px solid #C9D1CE', borderRadius: '8px', padding: '0 10px', fontSize: '14px', background: '#FFFFFF' }}>
              <option value="all">すべての設備</option>
              <option value="PR-201">PR-201 プレス機 1号</option>
              <option value="PR-202">PR-202 プレス機 2号</option>
              <option value="CN-210">CN-210 NC旋盤 A</option>
              <option value="CV-230">CV-230 搬送コンベア</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '3 1 320px' }}>
            <label htmlFor="kw" style={{ fontSize: '12px', color: '#5B6663' }}>症状・キーワード</label>
            <input id="kw" type="text" value={kw} onChange={(e) => setKw(e.target.value)} placeholder="例：異音、油漏れ、ソレノイド" style={{ height: '44px', border: '1px solid #C9D1CE', borderRadius: '8px', padding: '0 12px', fontSize: '14px' }} />
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#5B6663', marginRight: '4px' }}>症状の分類</span>
          {catList.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              style={css('height: 36px; padding: 0 14px; border-radius: 18px; font-size: 13px; cursor: pointer; ' + (cat === c ? 'background: #0F6B5C; color: #FFFFFF; border: 1px solid #0F6B5C' : 'background: #FFFFFF; color: #1C2321; border: 1px solid #C9D1CE'))}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: '999 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '13px', color: '#5B6663' }} aria-live="polite">{rows.length + ' 件見つかりました（新しい順）'}</div>
          <div style={{ overflowX: 'auto', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px' }}>
            <table className="t" style={{ width: '100%', minWidth: '640px', fontSize: '13px' }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: '13%', textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' }}>発生日</th>
                  <th scope="col" style={{ width: '20%', textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' }}>設備</th>
                  <th scope="col" style={{ width: '12%', textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' }}>分類</th>
                  <th scope="col" style={{ width: '35%', textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' }}>症状</th>
                  <th scope="col" style={{ width: '10%', textAlign: 'right', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' }}>停止</th>
                  <th scope="col" style={{ width: '10%', textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #E1E4E1', color: '#5B6663', fontWeight: '500' }}>元データ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} style={css(r.id === selId ? 'background: #F0F7F4' : 'background: #FFFFFF')}>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #EEF0EE' }}>{r.date}</td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #EEF0EE' }}>
                      <button onClick={() => setSelId(r.id)} style={{ background: 'none', border: 'none', padding: '0', textAlign: 'left', color: '#0F6B5C', fontSize: '13px', fontWeight: '500', cursor: 'pointer', textDecoration: 'underline' }}>{r.eqName}</button>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #EEF0EE' }}>{r.cat}</td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #EEF0EE' }}>{r.symptom}</td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #EEF0EE', textAlign: 'right', whiteSpace: 'nowrap' }}>{r.stop}</td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid #EEF0EE' }}>
                      <span style={css('font-size: 11px; padding: 3px 8px; border-radius: 10px; white-space: nowrap; ' + (r.src === 'アプリ' ? 'background: #E7F1EE; color: #0A4D42' : 'background: #F1EEE6; color: #5C4A1E'))}>{r.src}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: '12px', color: '#5B6663' }}>「Excel移行」は、担当者ごとのExcelから取り込んだ過去の記録です。<Link to="/import">取り込み画面を見る</Link></div>
        </div>

        <div style={{ flex: '1 1 340px', minWidth: '0', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {sel ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '12px', color: '#5B6663' }}>{sel.date} ／ 担当 {sel.who}</span>
                <span style={{ fontSize: '18px', fontWeight: '700' }}>{sel.eqName}</span>
                <span style={{ fontSize: '14px' }}>{sel.symptom}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '12px', background: '#F4F5F3', borderRadius: '8px' }}><span style={{ fontSize: '12px', color: '#5B6663' }}>原因</span><span style={{ fontSize: '14px', lineHeight: '1.7' }}>{sel.cause}</span></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '12px', background: '#E7F1EE', borderRadius: '8px' }}><span style={{ fontSize: '12px', color: '#0A4D42' }}>処置</span><span style={{ fontSize: '14px', lineHeight: '1.7' }}>{sel.action}</span></div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', fontSize: '13px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ color: '#5B6663', fontSize: '12px' }}>ライン停止</span><span>{sel.stop}</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ color: '#5B6663', fontSize: '12px' }}>交換部品</span><span>{sel.parts}</span></div>
              </div>
              <Link to="/record" style={{ height: '44px', border: '1px solid #0F6B5C', borderRadius: '8px', background: '#FFFFFF', color: '#0F6B5C', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>この対応を参考に記録をつくる</Link>
            </div>
          ) : (
            <div style={{ fontSize: '14px', color: '#5B6663', lineHeight: '1.7' }}>一覧の設備名を押すと、原因と処置の詳細がここに出ます。</div>
          )}
        </div>
      </div>
    </PcPage>
  );
}
