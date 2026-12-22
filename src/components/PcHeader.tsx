import { Link } from 'react-router';

const NAV = [
  { to: '/search', label: '過去事例の検索' },
  { to: '/leader', label: '点検の実施状況' },
  { to: '/manager', label: '工場横断の集計' },
  { to: '/import', label: 'Excelの取り込み' },
] as const;

type Props = {
  /** 下線を付けるナビ（/record は source/ のとおり「過去事例の検索」） */
  active: (typeof NAV)[number]['to'];
  /** 右端の利用者名 */
  user: string;
};

/** PC画面の共通ヘッダー（濃い帯） */
export function PcHeader({ active, user }: Props) {
  return (
    <div style={{ background: '#1C2321', color: '#FFFFFF', padding: '14px 32px', display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'center', justifyContent: 'space-between' }}>
      <Link to="/" style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', textDecoration: 'none' }}>設備保全記録</Link>
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '14px' }}>
        {NAV.map((n) =>
          n.to === active ? (
            <Link key={n.to} to={n.to} aria-current="page" style={{ color: '#FFFFFF', textDecoration: 'none', borderBottom: '2px solid #5FC4A8', paddingBottom: '4px' }}>{n.label}</Link>
          ) : (
            <Link key={n.to} to={n.to} style={{ color: '#C9D1CE', textDecoration: 'none' }}>{n.label}</Link>
          ),
        )}
      </nav>
      <div style={{ fontSize: '13px', color: '#C9D1CE' }}>{user}</div>
    </div>
  );
}

/** PC画面の外側（背景・フォント）と本文の幅 */
export function PcPage({ children, padding = '28px 32px 40px', gap = '20px', ...header }: Props & { children: React.ReactNode; padding?: string; gap?: string }) {
  return (
    <div style={{ minHeight: '100vh', boxSizing: 'border-box', background: '#F4F5F3', fontFamily: "'Noto Sans JP', sans-serif", color: '#1C2321' }}>
      <PcHeader {...header} />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding, display: 'flex', flexDirection: 'column', gap }}>{children}</div>
    </div>
  );
}
