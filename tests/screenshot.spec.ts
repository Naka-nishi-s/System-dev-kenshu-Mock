import { test } from '@playwright/test';

/** 各画面を初期状態で撮影し shots/ に置く（screenshots/ の正解と見比べる） */
const PAGES = [
  { path: '/field', file: '01_field_home', width: 390, height: 844 },
  { path: '/search', file: '02_search', width: 1280, height: 840 },
  { path: '/leader', file: '03_leader', width: 1280, height: 720 },
  { path: '/manager', file: '04_manager', width: 1280, height: 660 },
  { path: '/record', file: '05_record', width: 1280, height: 900 },
  { path: '/import', file: '06_import_step1', width: 1280, height: 860 },
  { path: '/', file: '00_top', width: 1280, height: 720 },
];

for (const p of PAGES) {
  test(`撮影 ${p.path}`, async ({ page }) => {
    await page.setViewportSize({ width: p.width, height: p.height });
    await page.goto(p.path);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `shots/${p.file}.png`, fullPage: true });
  });
}
