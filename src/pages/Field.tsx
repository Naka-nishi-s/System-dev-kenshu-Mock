import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { usePageTitle } from '../components/usePageTitle';
import { CHECK_ITEMS, FIELD_EQUIPMENT } from '../data/field';
import { css } from '../styles/css';

type Screen = 'home' | 'check' | 'done';
type Result = 'ok' | 'ng';

const OK_ON = 'height: 48px; border-radius: 8px; border: 2px solid #0F6B5C; background: #E7F1EE; color: #0A4D42; font-size: 15px; font-weight: 700; cursor: pointer';
const OFF = 'height: 48px; border-radius: 8px; border: 1px solid #C9D1CE; background: #FFFFFF; color: #5B6663; font-size: 15px; cursor: pointer';
const NG_ON = 'height: 48px; border-radius: 8px; border: 2px solid #C2410C; background: #FFF1EA; color: #9A3412; font-size: 15px; font-weight: 700; cursor: pointer';

/** 現場アプリ：毎朝の点検（source/Main.dc.html） */
export default function Field() {
  usePageTitle('現場アプリ 毎朝の点検');
  const [screen, setScreen] = useState<Screen>('home');
  const [eq, setEq] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, Result>>({});
  const [procFor, setProcFor] = useState<string | null>(null);
  const [online, setOnline] = useState(false);
  const [pending, setPending] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({ E1: true, E2: true });

  const eqs = FIELD_EQUIPMENT;
  const doneCount = eqs.filter((e) => done[e.id]).length;
  const cur = eqs.find((e) => e.id === eq);
  const proc = CHECK_ITEMS.find((x) => x.id === procFor);
  const next = eqs.find((e) => !done[e.id]) ?? eqs[0];
  const ngCount = CHECK_ITEMS.filter((it) => results[it.id] === 'ng').length;

  const open = (id: string) => {
    setScreen('check');
    setEq(id);
    setResults({});
  };
  const toggleConn = () => {
    // 接続中にすると、未送信の記録は送信されて 0 件になる
    if (!online) setPending(0);
    setOnline(!online);
  };
  const submit = () => {
    setScreen('done');
    if (eq) setDone({ ...done, [eq]: true });
    setPending(online ? 0 : pending + 1);
  };

  const headerTitle = screen === 'home' ? '毎朝の点検' : cur ? cur.name + '（' + cur.code + '）' : '';

  return (
    <div className="field-stage">
      <Link to="/" className="field-back">← 画面の一覧に戻る</Link>
      <div className="field-phone">
        <div className="field-app" style={{ width: '390px', height: '844px', boxSizing: 'border-box', background: '#F4F5F3', fontFamily: "'Noto Sans JP', sans-serif", color: '#1C2321', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: '#1C2321', color: '#FFFFFF', padding: '20px 20px 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '13px', color: '#C9D1CE' }}>第1工場 ライン3 ／ 佐藤（若手）</div>
              <button onClick={toggleConn} style={css('border: none; border-radius: 14px; padding: 6px 12px; font-size: 12px; cursor: pointer; ' + (online ? 'background: #CDEBE2; color: #0A4D42' : 'background: #FDE3D3; color: #9A3412'))}>
                {online ? 'Wi-Fi 接続中' : '圏外（端末に保存）'}
              </button>
            </div>
            <div style={{ fontSize: '20px', fontWeight: '700' }}>{headerTitle}</div>
          </div>

          {screen === 'home' && (
            <div style={{ flex: '1', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: '#FFFFFF', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', border: '1px solid #E1E4E1' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}><span style={{ fontWeight: '500' }}>今日の点検</span><span>{doneCount} / {eqs.length} 台 完了</span></div>
                <div style={{ height: '8px', background: '#E1E4E1', borderRadius: '4px', overflow: 'hidden' }}><div style={css('height: 100%; background: #0F6B5C; width: ' + Math.round((doneCount / eqs.length) * 100) + '%')}></div></div>
                {pending > 0 && <div style={{ fontSize: '12px', color: '#9A3412' }}>未送信 {pending} 件：Wi-Fi圏に入ると自動で送信します</div>}
              </div>
              {/* SPEC 5章：一覧から選ぶのを基本にし、QRはその下にオプションとして置く */}
              <h2 style={{ margin: '0', fontSize: '13px', fontWeight: '400', color: '#5B6663' }}>点検ルートの順</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {eqs.map((e) => {
                  const d = !!done[e.id];
                  return (
                    <button key={e.id} onClick={() => open(e.id)} style={{ minHeight: '60px', background: '#FFFFFF', border: '1px solid #E1E4E1', borderRadius: '10px', padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', cursor: 'pointer', color: '#1C2321' }}>
                      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '15px', fontWeight: '500' }}>{e.name}</span><span style={{ fontSize: '12px', color: '#5B6663' }}>{e.code}</span></span>
                      <span style={css('font-size: 12px; padding: 4px 10px; border-radius: 12px; ' + (d ? 'background: #E7F1EE; color: #0A4D42' : 'background: #F4F5F3; color: #5B6663; border: 1px solid #C9D1CE'))}>{d ? '完了' : '未点検'}</span>
                    </button>
                  );
                })}
              </div>
              <button onClick={() => open(next.id)} style={{ height: '48px', border: '1px solid #0F6B5C', borderRadius: '12px', background: '#FFFFFF', color: '#0F6B5C', fontSize: '17px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" /></svg>
                QRコードで設備を選ぶ（オプション）
              </button>
            </div>
          )}

          {screen === 'check' && (
            <div style={{ flex: '1', overflowY: 'auto', padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => setScreen('home')} style={{ background: 'none', border: 'none', color: '#0F6B5C', fontSize: '14px', padding: '8px 0', cursor: 'pointer' }}>← 一覧に戻る</button>
                <span style={{ fontSize: '12px', color: '#5B6663' }}>異常のときだけ押してください</span>
              </div>
              {CHECK_ITEMS.map((it) => {
                const ng = results[it.id] === 'ng';
                return (
                  <div key={it.id} style={css('background: #FFFFFF; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 10px; border: ' + (ng ? '2px solid #C2410C' : '1px solid #E1E4E1'))}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '15px', fontWeight: '500' }}>{it.label}</span><span style={{ fontSize: '12px', color: '#5B6663' }}>{it.hint}</span></div>
                      <button onClick={() => setProcFor(it.id)} aria-label={`${it.label}の手順を見る`} style={{ flexShrink: '0', background: '#E7F1EE', color: '#0A4D42', border: 'none', borderRadius: '6px', fontSize: '12px', padding: '6px 10px', cursor: 'pointer' }}>手順を見る</button>
                    </div>
                    <div role="group" aria-label={it.label} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                      <button onClick={() => setResults({ ...results, [it.id]: 'ok' })} aria-pressed={!ng} style={css(ng ? OFF : OK_ON)}>正常</button>
                      <button onClick={() => setResults({ ...results, [it.id]: 'ng' })} aria-pressed={ng} style={css(ng ? NG_ON : OFF)}>異常</button>
                    </div>
                    {ng && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label htmlFor={`memo-${it.id}`} style={{ fontSize: '12px', color: '#9A3412' }}>状況のメモ（音声入力も可）</label>
                        <input id={`memo-${it.id}`} type="text" placeholder="例：いつもより音が大きい" style={{ height: '40px', border: '1px solid #E0B9A4', borderRadius: '6px', padding: '0 10px', fontSize: '14px', fontFamily: 'inherit' }} />
                        <div style={{ fontSize: '12px', color: '#9A3412' }}>記録すると班長と保全課に通知されます</div>
                      </div>
                    )}
                  </div>
                );
              })}
              <button onClick={submit} style={{ height: '56px', border: 'none', borderRadius: '12px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '4px' }}>記録する（異常 {ngCount} 件）</button>
            </div>
          )}

          {screen === 'done' && (
            <div style={{ flex: '1', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '36px', background: '#E7F1EE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0F6B5C" strokeWidth="2.5" aria-hidden="true"><path d="M5 12l5 5L19 7" /></svg></div>
              <div style={{ fontSize: '20px', fontWeight: '700' }}>記録しました</div>
              <div style={{ fontSize: '14px', color: '#5B6663', lineHeight: '1.7' }}>{online ? 'サーバーに送信しました。班長の画面にすぐ反映されます。' : '圏外のため端末に保存しました。Wi-Fiの届く場所に入ると自動で送信します。'}</div>
              <div style={{ fontSize: '13px', color: '#5B6663' }}>所要時間 0分48秒</div>
              <button onClick={() => open(next.id)} style={{ width: '100%', height: '56px', border: 'none', borderRadius: '12px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '12px' }}>次の設備を読み取る</button>
              <button onClick={() => setScreen('home')} style={{ width: '100%', height: '48px', border: '1px solid #C9D1CE', borderRadius: '12px', background: '#FFFFFF', color: '#1C2321', fontSize: '15px', cursor: 'pointer' }}>一覧に戻る</button>
            </div>
          )}

          {proc && <ProcedureSheet title={proc.label} steps={proc.steps} onClose={() => setProcFor(null)} />}
        </div>
      </div>
    </div>
  );
}

/** 手順書のシート（下から開く）。開いたら「×」にフォーカスし、Escで閉じる */
function ProcedureSheet({ title, steps, onClose }: { title: string; steps: string[]; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div style={{ position: 'absolute', inset: '0', background: 'rgba(28,35,33,0.5)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div role="dialog" aria-modal="true" aria-label={`${title}の手順`} style={{ background: '#FFFFFF', borderRadius: '16px 16px 0 0', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '80%', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '17px', fontWeight: '700' }}>{title}</span><span style={{ fontSize: '12px', color: '#5B6663' }}>既存の点検手順書より ／ 端末に保存済み（圏外でも表示）</span></div>
          <button ref={closeRef} onClick={onClose} aria-label="閉じる" style={{ width: '44px', height: '44px', border: 'none', background: '#F4F5F3', borderRadius: '22px', fontSize: '18px', cursor: 'pointer' }}>×</button>
        </div>
        <div data-picture-slot="" style={{ width: '100%', aspectRatio: '16 / 9', background: '#E7ECEA', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', color: '#5B6663' }}>点検箇所の写真</div>
        <ol style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {steps.map((text, i) => (
            <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{ flexShrink: '0', width: '26px', height: '26px', borderRadius: '13px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
              <span style={{ fontSize: '14px', lineHeight: '1.7' }}>{text}</span>
            </li>
          ))}
        </ol>
        <button onClick={onClose} style={{ height: '52px', border: 'none', borderRadius: '12px', background: '#0F6B5C', color: '#FFFFFF', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>確認した</button>
      </div>
    </div>
  );
}
