import { useState } from 'react';
import { Link } from 'react-router';
import { PcPage } from '../components/PcHeader';
import { usePageTitle } from '../components/usePageTitle';
import { CATEGORIES } from '../data/categories';
import { PAST_CASES } from '../data/record';
import { css } from '../styles/css';

const labelStyle = { fontSize: '13px', fontWeight: '500' } as const;
const required = <span style={{ color: '#9A3412' }}>必須</span>;
const inputStyle = { height: '44px', border: '1px solid #C9D1CE', borderRadius: '8px', padding: '0 12px', fontSize: '14px' } as const;
const textareaStyle = { border: '1px solid #C9D1CE', borderRadius: '8px', padding: '10px 12px', fontSize: '14px', resize: 'vertical' } as const;
const fieldStyle = { display: 'flex', flexDirection: 'column', gap: '6px' } as const;

/** 故障・修理の記録（source/Record.dc.html） */
export default function Record() {
  usePageTitle('故障・修理の記録');
  const [eq, setEq] = useState('PR-201');
  const [cat, setCat] = useState('異音');
  const [saved, setSaved] = useState(false);
  const [used, setUsed] = useState<string | null>(null);

  // 似た過去事例：同じ設備かつ同じ分類
  const sugg = PAST_CASES.filter((p) => p.code === eq && p.cat === cat);

  return (
    <PcPage active="/search" user="保全課 田中" padding="24px 32px 40px" gap="18px">
      <Link to="/search" style={{ fontSize: '14px', textDecoration: 'none' }}>← 過去事例の検索に戻る</Link>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>故障・修理を記録する</h1>
        <p style={{ margin: '0', fontSize: '14px', color: '#5B6663' }}>現場のスマホからも同じ項目で入力できます。症状の分類は検索と同じ選択肢なので、記録はそのまま検索で見つかるようになります。</p>
      </div>

      {saved && (
        <div role="status" style={{ background: '#E7F1EE', border: '1px solid #9FCFC0', borderRadius: '12px', padding: '16px 20px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '15px', fontWeight: '700', color: '#0A4D42' }}>記録しました</span>
            <span style={{ fontSize: '13px', color: '#0A4D42' }}>{eq + '（' + cat + '）の故障・修理記録を保存しました。検索と集計にすぐ反映されます。'}</span>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/search" style={{ height: '40px', padding: '0 16px', borderRadius: '8px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '13px', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>検索で確認する</Link>
            <button onClick={() => { setSaved(false); setUsed(null); }} style={{ height: '40px', padding: '0 16px', borderRadius: '8px', background: '#FFFFFF', color: '#0F6B5C', border: '1px solid #0F6B5C', fontSize: '13px', cursor: 'pointer' }}>続けて記録する</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: '999 1 560px', minWidth: '0', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
            <div style={fieldStyle}>
              <label htmlFor="r-eq" style={labelStyle}>設備 {required}</label>
              <select id="r-eq" value={eq} onChange={(e) => setEq(e.target.value)} style={{ height: '44px', border: '1px solid #C9D1CE', borderRadius: '8px', padding: '0 10px', fontSize: '14px', background: '#FFFFFF' }}>
                <option value="PR-201">PR-201 プレス機 1号（第1工場 ライン3）</option>
                <option value="PR-202">PR-202 プレス機 2号（第1工場 ライン3）</option>
                <option value="CN-210">CN-210 NC旋盤 A（第1工場 ライン3）</option>
                <option value="CV-230">CV-230 搬送コンベア（第1工場 ライン3）</option>
              </select>
              <span style={{ fontSize: '12px', color: '#5B6663' }}>スマホでは設備のQRを読むと自動で入ります</span>
            </div>
            <div style={fieldStyle}>
              <label htmlFor="r-dt" style={labelStyle}>発生日時 {required}</label>
              <input id="r-dt" type="text" defaultValue="2026/12/21 9:10" style={inputStyle} />
            </div>
          </div>

          <div role="group" aria-labelledby="r-cat" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span id="r-cat" style={labelStyle}>症状の分類 {required}</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  style={css('height: 40px; padding: 0 16px; border-radius: 20px; font-size: 14px; cursor: pointer; ' + (cat === c ? 'background: #0F6B5C; color: #FFFFFF; border: 1px solid #0F6B5C' : 'background: #FFFFFF; color: #1C2321; border: 1px solid #C9D1CE'))}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div style={fieldStyle}>
            <label htmlFor="r-sym" style={labelStyle}>症状（見たこと・聞いたこと）</label>
            <textarea id="r-sym" rows={2} defaultValue="下降時にキーンという高い音。点検で佐藤さんが「異常」を報告。" style={textareaStyle} />
            <span style={{ fontSize: '12px', color: '#5B6663' }}>朝の点検で「異常」が出た設備は、その報告がここに引き継がれます</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            <div style={fieldStyle}>
              <label htmlFor="r-cause" style={labelStyle}>原因</label>
              <textarea id="r-cause" rows={3} placeholder="例：吸込みフィルタの目詰まり" style={textareaStyle} />
            </div>
            <div style={fieldStyle}>
              <label htmlFor="r-act" style={labelStyle}>処置</label>
              <textarea id="r-act" rows={3} placeholder="例：フィルタを交換、作動油を補充" style={textareaStyle} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
            <div style={fieldStyle}>
              <label htmlFor="r-parts" style={labelStyle}>交換部品</label>
              <input id="r-parts" type="text" placeholder="なしの場合は空欄" style={inputStyle} />
            </div>
            <div style={fieldStyle}>
              <label htmlFor="r-stop" style={labelStyle}>ライン停止（分）</label>
              <input id="r-stop" type="text" placeholder="例：45" style={inputStyle} />
            </div>
            <div style={fieldStyle}>
              <span style={labelStyle}>写真</span>
              {/* 見た目だけ（押しても何もしない） */}
              <button style={{ height: '44px', border: '1px dashed #9AA6A2', borderRadius: '8px', background: '#FAFBFA', fontSize: '13px', color: '#5B6663', cursor: 'pointer' }}>＋ 写真を添付</button>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end', borderTop: '1px solid #EEF0EE', paddingTop: '16px' }}>
            {/* 見た目だけ（押しても何もしない） */}
            <button style={{ height: '48px', padding: '0 20px', border: '1px solid #C9D1CE', borderRadius: '8px', background: '#FFFFFF', fontSize: '14px', cursor: 'pointer' }}>下書き保存（修理中）</button>
            <button onClick={() => setSaved(true)} style={{ height: '48px', padding: '0 28px', border: 'none', borderRadius: '8px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>記録する</button>
          </div>
        </div>

        <div style={{ flex: '1 1 340px', minWidth: '0', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>似た過去事例</h2>
            <span style={{ fontSize: '12px', color: '#5B6663' }} aria-live="polite">{eq + ' ／ ' + cat + ' で見つかった件数：' + sugg.length + ' 件'}</span>
          </div>
          {sugg.map((s) => (
            <div key={s.id} style={{ border: '1px solid #E1E4E1', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '12px', color: '#5B6663' }}><span>{s.date} ／ {s.code}</span><span>{s.cat}</span></div>
              <div style={{ fontSize: '14px', fontWeight: '500' }}>{s.symptom}</div>
              <div style={{ fontSize: '13px', lineHeight: '1.6' }}><span style={{ color: '#5B6663' }}>原因：</span>{s.cause}</div>
              <div style={{ fontSize: '13px', lineHeight: '1.6' }}><span style={{ color: '#5B6663' }}>処置：</span>{s.action}</div>
              <button onClick={() => setUsed(s.id)} style={{ alignSelf: 'flex-start', height: '36px', padding: '0 12px', border: '1px solid #0F6B5C', borderRadius: '8px', background: '#FFFFFF', color: '#0F6B5C', fontSize: '12px', cursor: 'pointer' }}>
                {used === s.id ? '参考にしました' : 'この対応を参考にする'}
              </button>
            </div>
          ))}
          {sugg.length === 0 && (
            <div style={{ fontSize: '13px', color: '#5B6663', lineHeight: '1.7' }}>この設備・分類の過去事例はまだありません。分類を「すべて」の範囲で探すには検索画面を使ってください。</div>
          )}
        </div>
      </div>
    </PcPage>
  );
}
