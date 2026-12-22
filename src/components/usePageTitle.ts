import { useEffect } from 'react';

/** ブラウザのタブの題名（source/ の <title> と同じ） */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
