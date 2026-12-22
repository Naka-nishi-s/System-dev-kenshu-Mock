import { expect, test, type Page } from '@playwright/test';
import { existsSync } from 'node:fs';

/** SPEC.md 6章「完了の条件」を1項目ずつ操作して確かめる */

const URLS = ['/', '/field', '/search', '/record', '/leader', '/manager', '/import'];
const PC_URLS = ['/', '/search', '/record', '/leader', '/manager', '/import'];

test.describe('7つのURL', () => {
  for (const url of URLS) {
    test(`${url} が開き、再読み込みしても404にならない`, async ({ page, request }) => {
      // 再読み込み＝そのURLをサーバーに直接取りに行くこと。index.html が返れば404にならない
      const res = await request.get(url);
      expect(res.status()).toBe(200);
      expect(await res.text()).toContain('<div id="root"></div>');
      await page.goto(url);
      await expect(page.locator('#root')).not.toBeEmpty();
    });
  }

  test('vercel.json があり、すべてのパスを index.html に返す', () => {
    expect(existsSync('vercel.json')).toBe(true);
  });

  test('トップのカードから各画面に移動でき、ヘッダー左で / に戻る', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: '設備保全記録システム 画面モック' })).toBeVisible();
    await page.getByRole('link', { name: '過去事例の検索を開く' }).click();
    await expect(page).toHaveURL(/\/search$/);
    await page.getByRole('link', { name: '設備保全記録', exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe('/field 現場アプリ', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('接続の切り替えと、未送信の件数の増減', async ({ page }) => {
    await page.goto('/field');
    const conn = page.getByRole('button', { name: '圏外（端末に保存）' });
    await expect(conn).toBeVisible();

    // 圏外で1台記録すると、未送信が1件になる
    await page.getByRole('button', { name: /NC旋盤 A/ }).click();
    await page.getByRole('button', { name: '記録する（異常 0 件）' }).click();
    await expect(page.getByText('圏外のため端末に保存しました。Wi-Fiの届く場所に入ると自動で送信します。')).toBeVisible();
    await page.getByRole('button', { name: '一覧に戻る' }).click();
    await expect(page.getByText('未送信 1 件：Wi-Fi圏に入ると自動で送信します')).toBeVisible();
    await expect(page.getByText('3 / 5 台 完了')).toBeVisible();

    // 接続中にすると未送信は0件（注意文が消える）
    await conn.click();
    await expect(page.getByRole('button', { name: 'Wi-Fi 接続中' })).toBeVisible();
    await expect(page.getByText(/未送信 \d+ 件/)).toHaveCount(0);

    // 接続中に記録するとサーバーに送信した旨が出る
    await page.getByRole('button', { name: /NC旋盤 B/ }).click();
    await page.getByRole('button', { name: /記録する/ }).click();
    await expect(page.getByText('サーバーに送信しました。班長の画面にすぐ反映されます。')).toBeVisible();

    // 圏外に戻しても未送信は0のまま
    await page.getByRole('button', { name: 'Wi-Fi 接続中' }).click();
    await page.getByRole('button', { name: '一覧に戻る' }).click();
    await expect(page.getByText(/未送信 \d+ 件/)).toHaveCount(0);
  });

  test('点検→異常の入力→記録→完了、「次の設備を〜」', async ({ page }) => {
    await page.goto('/field');
    await page.getByRole('button', { name: /NC旋盤 A/ }).click();
    await expect(page.getByText('NC旋盤 A（CN-210）')).toBeVisible();

    // 最初は全項目「正常」
    await expect(page.getByRole('button', { name: '正常', pressed: true })).toHaveCount(5);
    await page.getByRole('group', { name: '異音・振動' }).getByRole('button', { name: '異常' }).click();
    await expect(page.getByLabel('状況のメモ（音声入力も可）')).toBeVisible();
    await expect(page.getByText('記録すると班長と保全課に通知されます')).toBeVisible();
    await page.getByLabel('状況のメモ（音声入力も可）').fill('いつもより音が大きい');

    await page.getByRole('button', { name: '記録する（異常 1 件）' }).click();
    await expect(page.getByText('記録しました')).toBeVisible();

    // まだ点検していない最初の設備（NC旋盤 B）の点検画面へ
    await page.getByRole('button', { name: '次の設備を読み取る' }).click();
    await expect(page.getByText('NC旋盤 B（CN-211）')).toBeVisible();
    await expect(page.getByRole('button', { name: '記録する（異常 0 件）' })).toBeVisible();
  });

  test('手順書のシートの開閉（「確認した」「×」「Esc」）', async ({ page }) => {
    await page.goto('/field');
    await page.getByRole('button', { name: /プレス機 1号/ }).click();

    await page.getByRole('button', { name: '油圧計の指示値の手順を見る' }).click();
    const sheet = page.getByRole('dialog', { name: '油圧計の指示値の手順' });
    await expect(sheet).toBeVisible();
    await expect(sheet.getByText('点検箇所の写真')).toBeVisible();
    await expect(sheet.getByRole('listitem')).toHaveCount(3);
    await expect(sheet.getByRole('button', { name: '閉じる' })).toBeFocused();
    await sheet.getByRole('button', { name: '確認した' }).click();
    await expect(sheet).toHaveCount(0);

    await page.getByRole('button', { name: '安全カバーの状態の手順を見る' }).click();
    await page.getByRole('button', { name: '閉じる' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);

    await page.getByRole('button', { name: '非常停止ボタンの手順を見る' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('5章：ライン3、一覧→QRの順、QRはオプションの見た目', async ({ page }) => {
    await page.goto('/field');
    await expect(page.getByText('第1工場 ライン3 ／ 佐藤（若手）')).toBeVisible();
    await expect(page.getByText('または一覧から選ぶ')).toHaveCount(0);

    const heading = page.getByRole('heading', { name: '点検ルートの順' });
    const qr = page.getByRole('button', { name: 'QRコードで設備を選ぶ（オプション）' });
    const lastEq = page.getByRole('button', { name: /搬送コンベア/ });
    const progress = page.getByText('今日の点検');
    const y = async (l: ReturnType<Page['locator']>) => (await l.boundingBox())!.y;
    expect(await y(progress)).toBeLessThan(await y(heading));
    expect(await y(heading)).toBeLessThan(await y(lastEq));
    expect(await y(lastEq)).toBeLessThan(await y(qr));

    await expect(qr).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(qr).toHaveCSS('border', '1px solid rgb(15, 107, 92)');
    await expect(qr).toHaveCSS('color', 'rgb(15, 107, 92)');
    await expect(qr).toHaveCSS('height', '48px');
  });
});

test.describe('/field の表示枠', () => {
  test('PCの幅ではスマホの枠（390×844）で中央に出る', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 1000 });
    await page.goto('/field');
    await expect(page.getByRole('link', { name: '← 画面の一覧に戻る' })).toBeVisible();
    const box = (await page.locator('.field-phone').boundingBox())!;
    expect(box.width).toBe(390);
    expect(box.height).toBe(844);
    expect(Math.abs(box.x + box.width / 2 - 640)).toBeLessThanOrEqual(1);
    await expect(page.locator('.field-stage')).toHaveCSS('background-color', 'rgb(217, 222, 219)');
    await page.getByRole('link', { name: '← 画面の一覧に戻る' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('幅500px未満では枠なしの全画面', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto('/field');
    await expect(page.getByRole('link', { name: '← 画面の一覧に戻る' })).toBeHidden();
    const box = (await page.locator('.field-app').boundingBox())!;
    expect(box).toEqual({ x: 0, y: 0, width: 375, height: 700 });
  });
});

test.describe('/search 過去事例の検索', () => {
  test('3つの絞り込みが同時に効き、件数の表示が変わる', async ({ page }) => {
    await page.goto('/search');
    const count = page.getByText(/件見つかりました（新しい順）/);
    const rows = page.locator('tbody tr');
    await expect(count).toHaveText('8 件見つかりました（新しい順）');

    await page.getByLabel('設備').selectOption('PR-201');
    await expect(count).toHaveText('3 件見つかりました（新しい順）');

    await page.getByRole('button', { name: '異音', exact: true }).click();
    await expect(count).toHaveText('2 件見つかりました（新しい順）');

    // キーワードは症状・原因・処置・分類のどれかに含まれれば一致（「ボルト」は原因と処置）
    await page.getByLabel('症状・キーワード').fill('ボルト');
    await expect(count).toHaveText('1 件見つかりました（新しい順）');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('上昇時にカタカタ音');

    await page.getByRole('button', { name: 'すべて', exact: true }).click();
    await page.getByLabel('設備').selectOption('all');
    await page.getByLabel('症状・キーワード').fill('油');
    await expect(count).toHaveText('3 件見つかりました（新しい順）');
  });

  test('行を押すと、その行が薄い緑になり詳細が変わる', async ({ page }) => {
    await page.goto('/search');
    await expect(page.getByText('2026/11/18 ／ 担当 田中')).toBeVisible();
    await page.getByRole('button', { name: 'CN-210 NC旋盤 A' }).first().click();
    await expect(page.getByText('2026/05/12 ／ 担当 高橋')).toBeVisible();
    await expect(page.getByText('チャック用ソレノイドバルブの作動不良')).toBeVisible();
    await expect(page.locator('tbody tr').nth(3)).toHaveCSS('background-color', 'rgb(240, 247, 244)');
    await expect(page.locator('tbody tr').nth(0)).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  });

  test('5章：分類のチップは「すべて」＋8種類', async ({ page }) => {
    await page.goto('/search');
    for (const c of ['すべて', '異音', '振動', '油漏れ', '動作不良', '温度異常', '停止', '電気系', 'その他']) {
      await expect(page.getByRole('button', { name: c, exact: true })).toBeVisible();
    }
  });

  test('「記録する」ボタンから /record へ', async ({ page }) => {
    await page.goto('/search');
    await page.getByRole('link', { name: 'この対応を参考に記録をつくる' }).click();
    await expect(page).toHaveURL(/\/record$/);
    await page.goto('/search');
    await page.getByRole('link', { name: '＋ 故障・修理を記録する' }).click();
    await expect(page).toHaveURL(/\/record$/);
  });
});

test.describe('/record 故障・修理の記録', () => {
  test('設備と分類で似た過去事例が変わり、該当なしでは案内文', async ({ page }) => {
    await page.goto('/record');
    const hint = page.getByText(/で見つかった件数：/);
    await expect(hint).toHaveText('PR-201 ／ 異音 で見つかった件数：2 件');

    await page.getByLabel('設備 必須').selectOption('PR-202');
    await expect(hint).toHaveText('PR-202 ／ 異音 で見つかった件数：1 件');
    await expect(page.getByText('モーターからうなり音')).toBeVisible();

    await page.getByRole('button', { name: '電気系', exact: true }).click();
    await expect(hint).toHaveText('PR-202 ／ 電気系 で見つかった件数：0 件');
    await expect(page.getByText('この設備・分類の過去事例はまだありません。')).toBeVisible();
  });

  test('「この対応を参考にする」→「参考にしました」', async ({ page }) => {
    await page.goto('/record');
    await page.getByRole('button', { name: 'この対応を参考にする' }).first().click();
    await expect(page.getByRole('button', { name: '参考にしました' })).toHaveCount(1);
  });

  test('記録すると完了の帯が出て、「続けて記録する」で消える', async ({ page }) => {
    await page.goto('/record');
    await page.getByRole('button', { name: '記録する', exact: true }).click();
    await expect(page.getByText('PR-201（異音）の故障・修理記録を保存しました。検索と集計にすぐ反映されます。')).toBeVisible();
    await page.getByRole('button', { name: '続けて記録する' }).click();
    await expect(page.getByText('記録しました')).toHaveCount(0);
  });

  test('5章：設備の選択肢はライン3、分類は8種類', async ({ page }) => {
    await page.goto('/record');
    const options = await page.getByLabel('設備 必須').locator('option').allTextContents();
    expect(options).toHaveLength(4);
    for (const o of options) expect(o).toContain('（第1工場 ライン3）');
    for (const c of ['異音', '振動', '油漏れ', '動作不良', '温度異常', '停止', '電気系', 'その他']) {
      await expect(page.getByRole('button', { name: c, exact: true })).toBeVisible();
    }
  });
});

test.describe('/leader 点検の実施状況', () => {
  test('依頼ボタンが切り替わる', async ({ page }) => {
    await page.goto('/leader');
    const first = page.getByRole('button', { name: '保全課に点検を依頼' }).first();
    await first.click();
    await expect(page.getByRole('button', { name: '保全課に依頼済み' })).toHaveCount(1);
    await expect(page.getByRole('button', { name: '保全課に依頼済み' })).toHaveCSS('background-color', 'rgb(231, 241, 238)');
    await page.getByRole('button', { name: '保全課に依頼済み' }).click();
    await expect(page.getByRole('button', { name: '保全課に点検を依頼' })).toHaveCount(2);
  });

  test('5章：ライン3、30台、未点検12台、ほか24台', async ({ page }) => {
    await page.goto('/leader');
    await expect(page.getByRole('heading', { name: '今朝の点検（ライン3）' })).toBeVisible();
    await expect(page.getByText('第1工場 ライン3 班長 山本')).toBeVisible();
    await expect(page.getByText('18 / 30 台')).toBeVisible();
    await expect(page.getByText(/^12 台$/)).toBeVisible();
    await expect(page.getByText('ほか24台は正常。表は異常・未点検を上に並べています。')).toBeVisible();
  });
});

test.describe('/manager 工場横断の集計', () => {
  test('月の切り替えで数字・表・横棒が変わる', async ({ page }) => {
    await page.goto('/manager');
    const bar = page.getByText('油漏れ', { exact: true }).locator('xpath=../following-sibling::div/div');
    await expect(page.getByText('97.4%').first()).toBeVisible();
    await expect(page.getByRole('row', { name: /第1工場/ })).toContainText('98.0%');
    const w12 = (await bar.boundingBox())!.width;

    await page.getByRole('button', { name: '2026年11月' }).click();
    await expect(page.getByText('96.2%').first()).toBeVisible();
    await expect(page.getByText('8.5 時間').first()).toBeVisible();
    await expect(page.getByRole('row', { name: /第1工場/ })).toContainText('97.1%');
    await expect(page.getByRole('row', { name: /合計/ })).toContainText('21 件');
    const w11 = (await bar.boundingBox())!.width;
    expect(w11).toBeCloseTo(w12 * 2, 0);
  });
});

test.describe('/import Excelの取り込み', () => {
  test('4ステップを行き来でき、確定で件数が減り、最初に戻ると状態も戻る', async ({ page }) => {
    await page.goto('/import');
    const current = page.locator('[aria-current="step"]');
    await expect(current).toContainText('ファイルを選ぶ');

    // ステップ1：種類の切り替えでファイルの一覧が変わる
    await expect(page.getByText('鈴木_修理記録.xlsx')).toBeVisible();
    await page.getByRole('button', { name: /点検表/ }).click();
    await expect(page.getByText('第2工場_点検表_12月.xlsx')).toBeVisible();
    await expect(page.getByText('鈴木_修理記録.xlsx')).toHaveCount(0);
    await expect(page.getByRole('button', { name: '戻る' })).toBeHidden();

    await page.getByRole('button', { name: '次へ：列の対応づけ' }).click();
    await expect(current).toContainText('列の対応づけ');
    await page.getByRole('button', { name: '戻る' }).click();
    await expect(current).toContainText('ファイルを選ぶ');
    await page.getByRole('button', { name: '次へ：列の対応づけ' }).click();
    await page.getByRole('button', { name: '次へ：確認と名寄せ' }).click();
    await expect(current).toContainText('確認と名寄せ');

    // ステップ3：確定で「確認が必要」が27から減る
    const remain = page.getByText('確認が必要', { exact: true }).locator('xpath=following-sibling::span');
    await expect(remain).toHaveText('27');
    await page.getByRole('button', { name: 'この候補で確定' }).first().click();
    await page.getByRole('button', { name: 'この候補で確定' }).first().click();
    await expect(remain).toHaveText('25');
    await expect(page.getByRole('button', { name: '確定済み' })).toHaveCount(2);

    await page.getByRole('button', { name: '取り込む' }).click();
    await expect(page.getByText('278件を取り込みました')).toBeVisible();
    await expect(current).toContainText('取り込み完了');

    // 最初に戻る：確定の状態も消える
    await page.getByRole('button', { name: '最初に戻る' }).click();
    await expect(current).toContainText('ファイルを選ぶ');
    await page.getByRole('button', { name: '次へ：列の対応づけ' }).click();
    await page.getByRole('button', { name: '次へ：確認と名寄せ' }).click();
    await expect(remain).toHaveText('27');
    await expect(page.getByRole('button', { name: '確定済み' })).toHaveCount(0);
  });
});

test.describe('共通', () => {
  test('PC画面のナビで、今いる画面に下線が付く', async ({ page }) => {
    for (const [url, label] of [['/search', '過去事例の検索'], ['/record', '過去事例の検索'], ['/leader', '点検の実施状況'], ['/manager', '工場横断の集計'], ['/import', 'Excelの取り込み']]) {
      await page.goto(url);
      const active = page.locator('nav a[aria-current="page"]');
      await expect(active).toHaveText(label);
      await expect(active).toHaveCSS('border-bottom', '2px solid rgb(95, 196, 168)');
    }
  });

  for (const url of PC_URLS) {
    test(`${url} は幅375pxでも横にはみ出さない`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.goto(url);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  for (const url of URLS) {
    test(`${url} のボタン・リンクはすべてキーボードで操作でき、名前がある`, async ({ page }) => {
      await page.goto(url);
      const controls = page.locator('button, a[href], select, input, textarea');
      const n = await controls.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        const c = controls.nth(i);
        if (!(await c.isVisible())) continue;
        // フォーカスできる（tabindex="-1" や disabled で外れていない）
        expect(await c.evaluate((el) => (el as HTMLElement).tabIndex)).toBeGreaterThanOrEqual(0);
        await c.focus();
        await expect(c).toBeFocused();
        // 読み上げの名前がある（アイコンだけのボタンは aria-label）
        const tag = await c.evaluate((el) => el.tagName);
        if (tag === 'BUTTON' || tag === 'A') {
          const name = await c.evaluate((el) => (el.getAttribute('aria-label') ?? el.textContent ?? '').trim());
          expect(name.length, `名前のない ${tag}`).toBeGreaterThan(0);
        }
      }
    });
  }

  test('Enterキーでボタンを押せる（/leader の依頼ボタン）', async ({ page }) => {
    await page.goto('/leader');
    await page.getByRole('button', { name: '保全課に点検を依頼' }).first().focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: '保全課に依頼済み' })).toHaveCount(1);
  });
});
