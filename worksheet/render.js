// 활동지 HTML → PDF 인쇄 + 쪽 높이 검사 + 미리보기 PNG
// 사용: node worksheet/render.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const dir = __dirname;
const LV = { ga: '가용', na: '나용', da: '다용' };
(async () => {
  const b = await chromium.launch();
  let ok = true;
  for (const [lv, name] of Object.entries(LV)) {
    const url = 'file://' + path.join(dir, 'html', lv + '.html');
    // 높이 측정: 뷰포트 703px + print 미디어
    const pg = await b.newPage({ viewport: { width: 703, height: 1000 } });
    await pg.emulateMedia({ media: 'print' });
    await pg.goto(url); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
    const h = await pg.evaluate(() => [...document.querySelectorAll('.page')].map(e => Math.round(e.getBoundingClientRect().height / 96 * 25.4)));
    const dotted = await pg.evaluate(() => { const t = document.querySelector('.trace'); return t ? getComputedStyle(t).fontFamily : '-'; });
    const fontOk = await pg.evaluate(() => document.fonts.check('20pt DottedKR', '가'));
    const out = path.join(dir, `2차시_활동지_겨울이야기_${name}.pdf`);
    await pg.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: '0', bottom: '0', left: '0', right: '0' } });
    const over = h.filter(x => x > 271);
    if (over.length) ok = false;
    console.log(name, 'pages', h.length, 'heights(mm)', h.join(','), over.length ? 'OVERFLOW' : 'ok', '| dotted font loaded:', fontOk, dotted);
    await pg.close();
    // 미리보기 PNG (화면 모드)
    const sp = await b.newPage({ viewport: { width: 900, height: 1300 }, deviceScaleFactor: 1 });
    await sp.goto(url); await sp.evaluate(() => document.fonts.ready); await sp.waitForTimeout(300);
    const pages = await sp.$$('.page');
    fs.mkdirSync(path.join(dir, 'preview'), { recursive: true });
    for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(dir, 'preview', `${lv}-${i + 1}.png`) });
    await sp.close();
  }
  await b.close();
  if (!ok) process.exitCode = 1;
})();
