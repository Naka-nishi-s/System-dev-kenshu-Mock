import type { CSSProperties } from 'react';

/**
 * source/ のスタイル文字列（"height: 36px; color: #FFF"）を React の style オブジェクトにする。
 * 状態で変わるスタイルを、元のモックと同じ文字列のまま書くために使う。
 */
export function css(text: string): CSSProperties {
  const style: Record<string, string> = {};
  for (const decl of text.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const key = decl.slice(0, i).trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    style[key] = decl.slice(i + 1).trim();
  }
  return style as CSSProperties;
}
