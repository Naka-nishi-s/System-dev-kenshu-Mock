import { useState } from 'react';
import { Link } from 'react-router';
import { PcPage } from '../components/PcHeader';
import { usePageTitle } from '../components/usePageTitle';
import { CHECK_ROWS, COLUMN_MAPS, FILES, HISTORY, KINDS, NEED_CHECK_TOTAL, NEXT_LABELS, STEP_LABELS, type Kind } from '../data/import';
import { css } from '../styles/css';

const MAP_ON = 'padding: 10px 12px; border: 1px solid #9FCFC0; background: #E7F1EE; color: #0A4D42; border-radius: 6px';
const MAP_SKIP = 'padding: 10px 12px; border: 1px solid #E1E4E1; background: #FFFFFF; color: #5B6663; border-radius: 6px';
const usageStyle = { fontSize: '13px', lineHeight: '1.7' } as const;

/** Excelの取り込み（source/Import.dc.html） */
export default function Import() {
  usePageTitle('Excelの取り込み');
  const [step, setStep] = useState(1);
  const [kind, setKind] = useState<Kind>('repair');
  const [ok, setOk] = useState<Record<string, boolean>>({});

  const remain = NEED_CHECK_TOTAL - Object.keys(ok).filter((k) => ok[k]).length;
  const next = () => {
    if (step === 4) {
      // 最初に戻る：確定の状態も消す
      setStep(1);
      setOk({});
    } else {
      setStep(step + 1);
    }
  };

  return (
    <PcPage active="/import" user="保全課 田中（管理者）">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>Excelの記録を取り込む</h1>
        <p style={{ margin: '0', fontSize: '14px', color: '#5B6663' }}>担当者ごとの修理記録や、工場ごとの点検表を取り込み、設備IDと症状の分類をそろえて保存します。</p>
      </div>

      <ol aria-label="取り込みの手順" style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const cur = n === step;
          const done = n < step;
          return (
            <li
              key={n}
              aria-current={cur ? 'step' : undefined}
              style={css('display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px 0 6px; border-radius: 20px; font-size: 13px; ' + (cur ? 'background: #0F6B5C; color: #FFFFFF' : done ? 'background: #E7F1EE; color: #0A4D42' : 'background: #FFFFFF; color: #5B6663; border: 1px solid #E1E4E1'))}
            >
              <span style={css('width: 28px; height: 28px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; ' + (cur ? 'background: #FFFFFF; color: #0F6B5C' : done ? 'background: #0F6B5C; color: #FFFFFF' : 'background: #F4F5F3; color: #5B6663'))}>{n}</span>
              {label}
            </li>
          );
        })}
      </ol>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: '999 1 600px', minWidth: '0', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div role="group" aria-labelledby="imp-kind" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span id="imp-kind" style={{ fontSize: '14px', fontWeight: '500' }}>取り込む記録の種類</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {KINDS.map((k) => (
                    <button
                      key={k.id}
                      onClick={() => setKind(k.id)}
                      aria-pressed={kind === k.id}
                      style={css('min-width: 200px; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 12px 16px; border-radius: 10px; cursor: pointer; text-align: left; ' + (kind === k.id ? 'border: 2px solid #0F6B5C; background: #E7F1EE; color: #0A4D42' : 'border: 1px solid #C9D1CE; background: #FFFFFF; color: #1C2321'))}
                    >
                      <span style={{ fontSize: '15px', fontWeight: '700' }}>{k.label}</span>
                      <span style={{ fontSize: '12px' }}>{k.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ border: '2px dashed #9AA6A2', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', background: '#FAFBFA' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5B6663" strokeWidth="1.8" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>
                <span style={{ fontSize: '14px' }}>Excelファイル（.xlsx / .xls / .csv）をここに置く</span>
                {/* 見た目だけ（押しても何もしない） */}
                <button style={{ height: '40px', padding: '0 16px', border: '1px solid #C9D1CE', borderRadius: '8px', background: '#FFFFFF', fontSize: '13px', cursor: 'pointer' }}>ファイルを選ぶ</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '13px', color: '#5B6663' }}>選んだファイル</span>
                {FILES[kind].map((f) => (
                  <div key={f.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', border: '1px solid #E1E4E1', borderRadius: '8px', padding: '10px 14px', fontSize: '14px' }}>
                    <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><span style={{ fontSize: '11px', padding: '3px 6px', borderRadius: '4px', background: '#E3F0E6', color: '#1E5631' }}>XLSX</span>{f.name}</span>
                    <span style={{ fontSize: '13px', color: '#5B6663' }}>{f.rows}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '16px', fontWeight: '700' }}>列の対応づけ：鈴木_修理記録.xlsx</span>
                <span style={{ fontSize: '13px', color: '#5B6663' }}>Excelの列が、システムのどの項目にあたるかを決めます。見出しの名前から自動で推定しています。</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 28px minmax(0, 1fr) minmax(0, 1.2fr)', gap: '10px 12px', alignItems: 'center', fontSize: '14px' }}>
                  <span style={{ fontSize: '12px', color: '#5B6663' }}>Excelの列</span><span></span><span style={{ fontSize: '12px', color: '#5B6663' }}>システムの項目</span><span style={{ fontSize: '12px', color: '#5B6663' }}>1行目の例</span>
                  {COLUMN_MAPS.map((m) => (
                    <div key={m.col} style={{ display: 'contents' }}>
                      <span style={{ padding: '10px 12px', background: '#F4F5F3', borderRadius: '6px' }}>{m.col}</span>
                      <span style={{ color: '#5B6663', textAlign: 'center' }}>→</span>
                      <span style={css(m.note ? MAP_ON : MAP_SKIP)}>{m.field}</span>
                      <span style={{ fontSize: '13px', color: '#5B6663' }}>{m.ex}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: '12px', color: '#5B6663' }}>同じ様式のファイルは、次回から同じ対応づけを使います。</div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '16px', fontWeight: '700' }}>確認と名寄せ</span>
                <span style={{ fontSize: '13px', color: '#5B6663' }}>設備名の書き方の揺れを設備IDにそろえ、症状から分類を推定しました。自信が低いものだけ確認してください。</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' }}>
                <div style={{ background: '#F4F5F3', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '12px', color: '#5B6663' }}>読み込んだ行</span><span style={{ fontSize: '22px', fontWeight: '700' }}>278</span></div>
                <div style={{ background: '#E7F1EE', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '12px', color: '#0A4D42' }}>自動でそろえた</span><span style={{ fontSize: '22px', fontWeight: '700', color: '#0A4D42' }}>251</span></div>
                <div style={{ background: '#FFF1EA', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '12px', color: '#9A3412' }}>確認が必要</span><span style={{ fontSize: '22px', fontWeight: '700', color: '#9A3412' }} aria-live="polite">{remain}</span></div>
              </div>
              {CHECK_ROWS.map((c) => {
                const done = !!ok[c.id];
                return (
                  <div key={c.id} style={css('border-radius: 10px; padding: 12px 14px; display: flex; flex-direction: column; gap: 10px; ' + (done ? 'border: 1px solid #9FCFC0; background: #F7FBF9' : 'border: 1px solid #F0C8B4; background: #FFFFFF'))}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', fontSize: '12px', color: '#5B6663' }}><span>{c.file} ／ {c.row}行目</span><span>{c.reason}</span></div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', fontSize: '14px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '12px', color: '#5B6663' }}>Excelの記載</span><span>{c.raw}</span></div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '12px', color: '#5B6663' }}>そろえた結果（候補）</span><span style={{ fontWeight: '500' }}>{c.guess}</span></div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => setOk({ ...ok, [c.id]: !done })}
                        aria-pressed={done}
                        style={css('height: 36px; padding: 0 12px; border-radius: 8px; font-size: 13px; cursor: pointer; ' + (done ? 'background: #E7F1EE; color: #0A4D42; border: 1px solid #9FCFC0' : 'background: #0F6B5C; color: #FFFFFF; border: none'))}
                      >
                        {done ? '確定済み' : 'この候補で確定'}
                      </button>
                      {/* 見た目だけ（押しても何もしない） */}
                      <button style={{ height: '36px', padding: '0 12px', border: '1px solid #C9D1CE', borderRadius: '8px', background: '#FFFFFF', fontSize: '13px', cursor: 'pointer' }}>別の候補を選ぶ</button>
                    </div>
                  </div>
                );
              })}
              <div style={{ fontSize: '12px', color: '#5B6663' }}>残りの確認は後からでもできます。確認待ちの行も取り込まれ、「要確認」の印がつきます。</div>
            </div>
          )}

          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '28px', background: '#E7F1EE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0F6B5C" strokeWidth="2.5" aria-hidden="true"><path d="M5 12l5 5L19 7" /></svg></div>
              <span style={{ fontSize: '20px', fontWeight: '700' }}>278件を取り込みました</span>
              <span style={{ fontSize: '14px', color: '#5B6663', lineHeight: '1.7' }}>検索と集計にすぐ反映されます。各記録には元のファイル名と行番号を残しているので、あとから元のExcelと照らし合わせられます。</span>
              <Link to="/search" style={{ height: '44px', padding: '0 18px', borderRadius: '8px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '14px', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>取り込んだ記録を検索する</Link>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', borderTop: '1px solid #EEF0EE', paddingTop: '16px' }}>
            {/* ステップ1では見えなくする（場所は残す） */}
            <button onClick={() => setStep(Math.max(1, step - 1))} style={css('height: 48px; padding: 0 20px; border: 1px solid #C9D1CE; border-radius: 8px; background: #FFFFFF; font-size: 14px; cursor: pointer; ' + (step === 1 ? 'visibility: hidden' : ''))}>戻る</button>
            <button onClick={next} style={{ height: '48px', padding: '0 24px', border: 'none', borderRadius: '8px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>{NEXT_LABELS[step - 1]}</button>
          </div>
        </div>

        <div style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>この画面の使いどころ</h2>
            <div style={usageStyle}><span style={{ fontWeight: '500' }}>PoCの開始時：</span>担当者ごとの修理記録Excelを一度に取り込み、過去事例を検索できるようにする</div>
            <div style={usageStyle}><span style={{ fontWeight: '500' }}>PoCの期間中：</span>試行しない工場の点検表を月に1回取り込み、工場横断の集計に使う</div>
            <div style={usageStyle}><span style={{ fontWeight: '500' }}>本格導入の後：</span>入力はアプリに一本化。ここは残った古いExcelの移行にだけ使う</div>
          </div>
          <div style={{ background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>取り込みの履歴</h2>
            {HISTORY.map((h) => (
              <div key={h.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '13px' }}><span>{h.name}</span><span style={{ color: '#5B6663' }}>{h.info}</span></div>
            ))}
          </div>
        </div>
      </div>
    </PcPage>
  );
}
