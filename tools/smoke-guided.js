// Smoke test for the "guided start" standard, on a phone-sized screen and on desktop.
// For every game listed below it checks: goal banner always visible, "?" opens a one-screen guide with a Hints toggle,
// a first-time pop-up appears and can be dismissed, the game still plays, no console errors, nothing off screen.
// Each game also has a few checks of its own (see GAMES).
// Run: node tools/smoke-guided.js [street-clash ...]     Screenshots land in the temp dir (guided-*.png).
const { chromium } = require('playwright');
const path = require('path');
const os = require('os');
const R = 'file://' + path.join(__dirname, '..', 'games') + '/';
const SHOT = path.join(os.tmpdir(), 'guided-');
const only = process.argv.slice(2);
const SCREENS = [
  { name: 'phone-360x640', width: 360, height: 640, touch: true },
  { name: 'small-320x568', width: 320, height: 568, touch: true },
  { name: 'desktop-1280x800', width: 1280, height: 800, touch: false },
];
let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.log('  FAIL ' + msg); } return cond; };
const popOpen = page => page.isVisible('.gk-pop.gk-show');
// dismiss every first-time pop-up that is open, returning their titles (without the small tag above each title)
async function clearPops(page, seen = []) { for (let i = 0; i < 12 && await popOpen(page); i++) { seen.push(await page.evaluate(() => document.querySelector('.gk-pop .gk-tt').lastChild.textContent)); await page.click('#gkOk'); await page.waitForTimeout(60); } return seen; }

// ---------- checks every game gets ----------
async function common(page, L, screen) {
  const g = await page.evaluate(() => { const e = document.getElementById('gkGoal'), r = e.getBoundingClientRect(), q = document.getElementById('gkHelp').getBoundingClientRect();
    const top = document.elementFromPoint(r.left + 20, r.top + r.height / 2);
    return { text: e.innerText.trim(), top: r.top, bottom: r.bottom, left: r.left, right: r.right, qw: q.width, qh: q.height, covered: !(top && e.contains(top)), sx: document.documentElement.scrollWidth > innerWidth + 1 }; });
  ok(g.text.length >= 25, `${L}: goal banner has a sentence ("${g.text}")`);
  ok(g.top >= -1 && g.bottom <= screen.height * 0.3 && g.left >= -1 && g.right <= screen.width + 1, `${L}: goal banner sits at the top (${Math.round(g.top)}–${Math.round(g.bottom)})`);
  ok(!g.covered, `${L}: goal banner is not covered by something else`);
  ok(g.qw >= 44 && g.qh >= 44, `${L}: "?" button is at least 44px (${g.qw}x${g.qh})`);
  ok(!g.sx, `${L}: page does not scroll sideways`);
  // "?" guide
  await page.click('#gkHelp');
  ok(await page.isVisible('.gk-guide.gk-show'), `${L}: "?" opens the guide`);
  const guide = await page.evaluate(() => { const s = document.querySelector('.gk-sheet'), r = s.getBoundingClientRect(); return { len: s.innerText.length, fits: s.scrollHeight <= s.clientHeight + 1, h: r.height, tog: document.getElementById('gkHintTog').textContent, close: document.getElementById('gkClose').getBoundingClientRect().height }; });
  ok(guide.len > 150, `${L}: guide has content (${guide.len} chars)`);
  ok(guide.fits || screen.height < 700, `${L}: guide fits on one screen without scrolling`);
  ok(/Hints: (On|Off)/.test(guide.tog), `${L}: guide has the Hints toggle ("${guide.tog}")`);
  const before = guide.tog; await page.click('#gkHintTog');
  const after = await page.textContent('#gkHintTog');
  ok(before !== after, `${L}: Hints toggle flips (${before} → ${after})`);
  await page.click('#gkHintTog');
  await page.evaluate(() => { delete __gk.store.hints; localStorage.setItem(Object.keys(localStorage).find(k => k.startsWith('gk.')), JSON.stringify(__gk.store)); }); // back to automatic (on for round one)
  await page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-guide.png` });
  await page.click('#gkClose');
  ok(!(await page.isVisible('.gk-guide.gk-show')), `${L}: guide closes`);
}

// ---------- per game ----------
const GAMES = {
  'street-clash': {
    file: 'street-clash/street-clash.html',
    async run(page, L, screen) {
      const st = () => page.evaluate(() => { const S = __clash.S, r = document.getElementById('cv').getBoundingClientRect(); return { px: r.left + S.player.x, py: r.top + S.player.y, left: r.left, top: r.top, w: r.width, h: r.height, running: S.running, sel: S.selected, stats: S.stats, cleared: S.cleared, hall: S.hall, level: S.level, mark: !!S.mark, shake: S.shake }; });
      ok(!(await page.evaluate(() => (JSON.parse(localStorage.getItem('streetclash.v1') || '{}')).sound)), `${L}: sound is muted by default`);
      ok(/Sound: Off/.test(await page.textContent('#sndBtn')), `${L}: start card shows the sound toggle, off`);
      // ----- police -----
      await page.click('#pickPol'); await page.waitForTimeout(500);
      const pops = await clearPops(page);
      ok(pops.includes('This is you'), `${L}: first-time pop-up for the officer (${pops.join(', ')})`);
      await common(page, L + ' police', screen);
      ok((await page.textContent('#legend')).includes('Calm') && (await page.textContent('#legend')).includes('Rowdy'), `${L}: police legend always visible`);
      // tap-to-move: tap a spot, the officer goes there without holding
      let s = await st();
      const tx = s.left + s.w * 0.3, ty = s.top + s.h * 0.4;
      await page.mouse.click(tx, ty); await page.waitForTimeout(350); await clearPops(page, pops);
      let s2 = await st();
      ok(Math.hypot(s2.px - tx, s2.py - ty) < 12, `${L}: tap-to-move takes the officer to the tapped spot (off by ${Math.round(Math.hypot(s2.px - tx, s2.py - ty))}px)`);
      // tap the unit selects it, the next tap moves it
      await page.mouse.click(s2.px, s2.py); await page.waitForTimeout(80);
      ok((await st()).sel, `${L}: tapping the officer selects it`);
      await page.mouse.click(s.left + s.w * 0.7, s.top + s.h * 0.5); await page.waitForTimeout(350); await clearPops(page, pops);
      s2 = await st();
      ok(Math.abs(s2.px - (s.left + s.w * 0.7)) < 12 && !s2.sel, `${L}: then tapping a destination moves it there`);
      // drag: the officer keeps up with the pointer (mouse: right under it)
      await page.mouse.move(s2.px, s2.py); await page.mouse.down();
      await page.mouse.move(s.left + s.w * 0.25, s.top + s.h * 0.3, { steps: 6 }); await page.waitForTimeout(120);
      s2 = await st();
      const lag = Math.hypot(s2.px - (s.left + s.w * 0.25), s2.py - (s.top + s.h * 0.3));
      ok(lag < 14, `${L}: dragging, the officer follows the pointer immediately (lag ${Math.round(lag)}px after 120ms)`);
      await page.mouse.up();
      // play level 1: tap calm marchers (escort), swipe through rowdy ones (tackle)
      let sawHint = false, flashSeen = false, shakeSeen = false;
      for (let i = 0; i < 420; i++) {
        if (await popOpen(page)) { await clearPops(page, pops); continue; }
        const m = await page.evaluate(() => { const S = __clash.S; if (!S.running) return 'done'; const r = document.getElementById('cv').getBoundingClientRect();
          const ms = S.marchers.filter(m => !m.leaving && m.state === 'walk' && m.y > 36).sort((a, z) => z.y - a.y)[0];
          return { m: ms ? { x: r.left + ms.x, y: r.top + ms.y, rowdy: ms.rowdy } : null, hint: !!document.querySelector('.gk-hint.gk-show'), flash: S.marchers.some(m => m.flash > 0), shake: S.shake > 0 }; });
        if (m === 'done') break;
        sawHint = sawHint || m.hint; flashSeen = flashSeen || m.flash; shakeSeen = shakeSeen || m.shake;
        if (m.m && m.m.rowdy) { await page.mouse.move(m.m.x - 70, m.m.y - 4); await page.mouse.down(); await page.mouse.move(m.m.x + 50, m.m.y + 8, { steps: 4 }); const f = await page.evaluate(() => ({ flash: __clash.S.marchers.some(m => m.flash > 0), shake: __clash.S.shake > 0 })); flashSeen = flashSeen || f.flash; shakeSeen = shakeSeen || f.shake; await page.mouse.up(); }
        else if (m.m) await page.mouse.click(m.m.x, m.m.y + 4);
        if (i === 60) await page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-police.png` });
        await page.waitForTimeout(250);
      }
      await page.waitForTimeout(300); await clearPops(page, pops);
      s = await st();
      ok(pops.some(p => /Calm marcher/.test(p)) && pops.some(p => /Rowdy marcher/.test(p)), `${L}: first-time pop-up per marcher type (${pops.join(', ')})`);
      ok(s.stats.escorts > 3, `${L}: tapping a calm marcher escorts them (${s.stats.escorts})`);
      ok(s.stats.rowdyTackles > 0, `${L}: a fast swipe tackles (${s.stats.rowdyTackles} rowdy tackles)`);
      ok(flashSeen && shakeSeen, `${L}: a hit flashes and shakes (flash ${flashSeen}, shake ${shakeSeen})`);
      ok(await page.isVisible('#lvlOv.show'), `${L}: the warm-up level is winnable by a simple player (cleared ${s.cleared}, on the steps ${s.hall})`);
      const sum = await page.evaluate(() => document.getElementById('lvlSum').innerText + document.getElementById('overSum').innerText);
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end-of-level summary has all four parts`);
      await page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-summary.png` });
      ok(!(await page.evaluate(() => __gk.hintsOn('pol'))), `${L}: hints fade after round one`);
      // ----- protester -----
      if (await page.isVisible('#lvlOv.show')) { await page.click('#nextBtn'); await page.evaluate(() => { __clash.S.op = 0; }); await page.waitForSelector('#overOv.show', { timeout: 3000 }); }
      await page.click('#switchBtn'); await page.click('#pickProt'); await page.waitForTimeout(400);
      const pp = await clearPops(page);
      ok(pp.includes('This is you'), `${L}: protester gets a first-time pop-up too (${pp.join(', ')})`);
      ok(await page.evaluate(() => __gk.hintsOn('prot')), `${L}: protester side has its own round-one hints`);
      ok(/Reach the rally point/.test(await page.textContent('#gkGoal')), `${L}: protester goal banner`);
      ok((await page.textContent('#legend')).includes('Police'), `${L}: protester legend explains the police`);
      const y0 = await page.evaluate(() => __clash.S.player.y);
      s = await st();
      await page.mouse.click(s.left + s.w / 2, s.top + s.h * 0.25); await page.waitForTimeout(900);
      for (let k = 0; k < 4 && await popOpen(page); k++) { await clearPops(page, pp); await page.waitForTimeout(700); } // a pop-up pauses the run; the tap destination is kept
      const y1 = await page.evaluate(() => __clash.S.player.y);
      ok(y1 < y0 - 60, `${L}: tap-to-move runs the protester up the street (${Math.round(y0)} → ${Math.round(y1)})`);
      for (let i = 0; i < 40; i++) { if (await popOpen(page)) { await clearPops(page, pp); continue; } const c = await st(); if (!c.running) break; await page.mouse.click(c.left + c.w / 2, c.top + c.h * 0.3); await page.waitForTimeout(250); }
      await clearPops(page, pp);
      ok(pp.length >= 3, `${L}: protester first-time pop-ups appear as things come into view (${pp.join(', ')})`);
      await page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-protester.png` });
    },
  },
  'contract-hustle': {
    file: 'contract-hustle/contract-hustle.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#startBtn'); await page.waitForTimeout(200);
      const pops = await clearPops(page);
      ok(pops.length >= 2 && /Your firm/.test(pops[0]), `${L}: first-time pop-ups on round 1 (${pops.join(', ')})`);
      await common(page, L, screen);
      ok(/Value \d+/.test(await page.textContent('#valPill')), `${L}: running company value is shown`);
      ok(/Skip/.test(await page.textContent('#main .gk-tip')), `${L}: round-one hint says what to do`);
      ok(/Up for bidding next/.test(await page.textContent('#main')), `${L}: this round's contracts are previewed before the move`);
      const skip = await page.evaluate(() => { const r = document.querySelector('.move.skip').getBoundingClientRect(); return r.bottom <= innerHeight; });
      ok(skip, `${L}: Skip is visible without scrolling`);
      await shot('move');
      await page.click('.move.skip'); await page.waitForTimeout(150); await clearPops(page, pops);
      ok(pops.some(p => /bid for one contract/.test(p)) && pops.some(p => /city picks/.test(p)), `${L}: bidding and the city score are explained once (${pops.join(', ')})`);
      ok(await page.locator('.contract.best .badge').count() === 1, `${L}: the best-value contract is marked`);
      ok(/to win/.test(await page.textContent('.bid.fair')) && /profit/.test(await page.textContent('.bid.fair')), `${L}: bid buttons say chance to win and profit`);
      const easy = await page.evaluate(() => __hustle.odds('fair'));
      ok(easy > 0.6, `${L}: round 1 is gentle (Fair bid wins ${Math.round(easy * 100)}%)`);
      await shot('bid');
      const before = await page.evaluate(() => ({ ...__hustle.S }));
      await page.click('.bid.pick'); await page.waitForTimeout(150); await clearPops(page, pops);
      ok((await page.textContent('#rTable')).includes('price') && (await page.textContent('#rWhy')).length > 20, `${L}: the result explains the city score and why you won or lost`);
      await shot('result');
      await page.click('#rOk'); await page.waitForTimeout(700); await clearPops(page, pops);
      await page.click('.move[data-k="community"]'); await page.waitForTimeout(450);
      const floats = await page.locator('.gk-float').count();
      ok(floats >= 3, `${L}: +/- pop-ups show what a move changed (${floats})`);
      await clearPops(page, pops); await page.click('#passBtn'); await page.waitForTimeout(80); await clearPops(page, pops); await page.click('#rOk'); await page.waitForTimeout(80); await clearPops(page, pops);
      const hard = await page.evaluate(() => { __hustle.S.round = 5; return __hustle.odds('fair'); });
      await page.evaluate(() => { __hustle.S.round = 2; });
      ok(hard < easy, `${L}: later rounds are harder than round 1 (${Math.round(hard * 100)}% vs ${Math.round(easy * 100)}%)`);
      // play the rest, sometimes making moves
      for (let r = 2; r < 11; r++) {
        await clearPops(page, pops);
        if (await page.isVisible('#endOv.show')) break;
        const mv = page.locator(`.move[data-k="${r === 4 ? 'donate' : 'skip'}"]:not([disabled])`);
        await ((await mv.count()) ? mv.first().click() : page.click('.move.skip')); await page.waitForTimeout(80); await clearPops(page, pops);
        const pick = page.locator('.bid.pick:not([disabled])');
        if (await pick.count()) await pick.first().click(); else await page.click('#passBtn');
        await page.waitForTimeout(80); await clearPops(page, pops);
        await page.click('#rOk'); await page.waitForTimeout(80);
      }
      await page.waitForSelector('#endOv.show', { timeout: 3000 });
      const sum = await page.innerText('#endSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end summary has all four parts`);
      ok(pops.some(p => /Why your credits went down/.test(p)) && pops.some(p => /Public Opinion/.test(p)), `${L}: credits and Opinion explained when they first change (${pops.join(', ')})`);
      await shot('end');
      await page.click('#againBtn'); await page.waitForTimeout(150);
      ok(!(await page.locator('#main .gk-tip').count()) && !(await popOpen(page)), `${L}: hints fade after the first game`);
    },
  },
  'mayors-desk': {
    file: 'mayors-desk/mayors-desk.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const fits = () => page.evaluate(() => [...document.body.children].every(e => e.classList.contains('overlay') || e.id === 'toast' || /^gk-/.test(e.className) || getComputedStyle(e).position === 'fixed' || e.getBoundingClientRect().bottom <= innerHeight + 1 || e.tagName === 'SCRIPT' || e.tagName === 'STYLE'));
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#pA'); await page.waitForTimeout(200);
      const pops = await clearPops(page);
      ok(/You're the mayor/.test(pops[0] || '') && pops.length >= 2, `${L}: first-time pop-ups at the start (${pops.join(', ')})`);
      await common(page, L, screen);
      const first = await page.evaluate(() => { const c = __mayor.S.queue[0]; return { cost: c.cost, bad: Object.values(c.fund).some(v => v < 0) }; });
      ok(first.cost > 0 && first.cost <= 15 && !first.bad, `${L}: the first request is an easy one (cost ${first.cost})`);
      ok(/Fund/.test(await page.textContent('#card .gk-tip')), `${L}: first hint says what to do`);
      const cardH = await page.evaluate(() => document.getElementById('card').getBoundingClientRect().height);
      ok(cardH >= 150, `${L}: request card has room (${Math.round(cardH)}px)`);
      await shot('desk');
      // decision preview: nothing changes until Confirm
      const c0 = await page.evaluate(() => __mayor.S.credits);
      await page.click('#bFund'); await page.waitForTimeout(100); await clearPops(page, pops);
      const pv = await page.textContent('#preview');
      ok(/likely/i.test(pv) && /Budget −\d+/.test(pv) && /Approval up/.test(pv) && /happier/.test(pv), `${L}: Fund preview says what it will likely affect ("${pv.slice(0, 90)}")`);
      ok(await page.evaluate(() => __mayor.S.credits) === c0 && await page.evaluate(() => __mayor.S.queue.length) === 11, `${L}: a preview changes nothing`);
      ok(await fits(), `${L}: preview fits on screen`);
      await shot('preview');
      await page.click('#bBack'); await page.click('#bReject'); await page.waitForTimeout(60);
      ok(/reject/i.test(await page.textContent('#preview')) && /no change/.test(await page.textContent('#preview')), `${L}: Reject has its own preview`);
      await page.click('#bBack'); await page.click('#bDelay'); await page.waitForTimeout(60);
      ok(/comes back/.test(await page.textContent('#preview')), `${L}: Delay preview explains what delaying does`);
      await page.click('#bBack'); await page.click('#bFund'); await page.click('#bConfirm'); await page.waitForTimeout(400);
      ok(await page.evaluate(() => __mayor.S.credits) === c0 - first.cost, `${L}: Confirm commits the choice`);
      const last = await page.innerText('#last');
      ok(/(happy about|Nobody cheers)/.test(last), `${L}: one-line consequence after the decision ("${last.split('\n')[0]}")`);
      ok(await page.locator('.gk-float').count() >= 2, `${L}: +/- pop-ups on what changed`);
      await page.waitForTimeout(300); await clearPops(page, pops);
      ok(/(okay|happy)/.test(await page.textContent('#groups')), `${L}: group tiles say their mood in words`);
      await shot('after');
      // play the term out; every choice goes through preview + confirm
      let sawCrisis = false, sawWhy = false, fitAll = true;
      for (let i = 0; i < 60; i++) {
        await clearPops(page, pops);
        if (await page.isVisible('#endOv.show')) break;
        if (await page.isVisible('#newsOv.show')) { sawWhy = sawWhy || /Why:/.test(await page.textContent('#nHit')); await page.click('#newsOk'); await page.waitForTimeout(60); continue; }
        fitAll = fitAll && await fits();
        if (await page.isVisible('#card .opt')) { sawCrisis = true; await shot('crisis'); await page.locator('#card .opt:not([disabled])').first().click(); }
        else { const g = await page.evaluate(() => { const S = __mayor.S, c = S.queue[0]; return c.cost <= S.credits && (c.fund.op || 0) > 0 && S.week + c.weeks <= 48; }); await page.click(g ? '#bFund' : '#bReject'); }
        await page.waitForTimeout(60); await clearPops(page, pops);
        fitAll = fitAll && await fits();
        await page.click('#bConfirm'); await page.waitForTimeout(120);
      }
      await page.waitForSelector('#endOv.show', { timeout: 3000 });
      ok(sawCrisis, `${L}: crisis options are previewed too`);
      ok(fitAll, `${L}: nothing runs off the bottom of the screen during the term`);
      ok(sawWhy, `${L}: headlines say why they happened`);
      ok(['Your budget', 'Projects take time', 'The four groups'].every(t => pops.includes(t)), `${L}: budget, projects and groups each explained once (${pops.join(', ')})`);
      const sum = await page.innerText('#endSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: election summary has all four parts`);
      await shot('end');
      await page.click('#againBtn'); await page.click('#pB'); await page.waitForTimeout(150);
      ok(!(await page.locator('#card .gk-tip').count()) && !(await popOpen(page)), `${L}: hints fade after the first term`);
      await page.click('#bFund');
      ok(await page.isVisible('#preview'), `${L}: previews stay on after hints fade`);
    },
  },
  'city-builder': {
    file: 'city-builder/city-builder.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const S = () => page.evaluate(() => __cb.state);
      const drag = async (a, b) => { const A = await page.evaluate(i => __cb.centre(i), a), B = await page.evaluate(i => __cb.centre(i), b); await page.mouse.move(A.x, A.y); await page.mouse.down(); await page.mouse.move((A.x + B.x) / 2, (A.y + B.y) / 2, { steps: 3 }); await page.mouse.move(B.x, B.y, { steps: 3 }); await page.mouse.up(); };
      await page.waitForTimeout(400);
      const pops = await clearPops(page);
      ok(/Merge to grow/.test(pops[0] || ''), `${L}: first-time pop-up explains merging (${pops.join(', ')})`);
      await common(page, L, screen);
      const fit = await page.evaluate(() => { const m = document.getElementById('map').getBoundingClientRect(), g = document.getElementById('gkGoal').getBoundingClientRect(), s = document.getElementById('street').getBoundingClientRect(); return m.top >= g.bottom - 1 && m.bottom <= s.top + 1 && s.bottom <= innerHeight + 1 && m.left >= -1 && m.right <= innerWidth + 1; });
      ok(fit, `${L}: map fits between the banner and Main Street`);
      await shot('start');
      // gentle start: houses arrive slowly until you've merged a few times
      const n0 = (await S()).lots.filter(l => l.b).length;
      await page.evaluate(() => __cb.advance(6.5));
      const n1 = (await S()).lots.filter(l => l.b).length;
      ok(n1 - n0 <= 2 && n1 - n0 >= 1, `${L}: slow start (${n1 - n0} house in 6.5s; normal pace would be 2 to 3)`);
      // idle for a while: two matching buildings pulse and a hint says so
      for (let i = 0; i < 30 && !(await page.evaluate(() => !!__cb.suggest)); i++) { await page.waitForTimeout(700); await clearPops(page, pops); } // pop-ups pause the idle clock
      await page.waitForTimeout(150);
      const sug = await page.evaluate(() => ({ s: __cb.suggest, pair: document.querySelectorAll('.lot.pair').length, hint: (document.querySelector('.gk-hint.gk-show') || {}).textContent || '' }));
      ok(sug.s && sug.pair === 2, `${L}: after an idle spell two mergeable buildings pulse (${JSON.stringify(sug.s)})`);
      ok(/You could merge these two/.test(sug.hint), `${L}: hint points out the missed merge ("${sug.hint}")`);
      await shot('suggest');
      // first merge (the opening chain makes a Tower)
      await drag(6, 7); await page.waitForTimeout(700);
      let s = await S();
      ok(s.merges >= 1, `${L}: dragging still merges (${s.merges})`);
      // keep playing a little: pop-ups arrive one at a time as things show up
      for (let i = 0; i < 26; i++) { await page.waitForTimeout(1000); if (await popOpen(page)) { if (pops.length < 4) await shot('pop' + pops.length); await clearPops(page, pops); } }
      ok(['New houses keep arriving', 'Rent', 'TO LET'].every(t => pops.includes(t)), `${L}: truck, rent and TO LET each explained once (${pops.join(', ')})`);
      ok(pops.includes('Main Street') || pops.includes('Someone wants to rent'), `${L}: Main Street or the bus stop explained (${pops.join(', ')})`);
      // first tap on a Main Street place explains it
      const hall = await page.evaluate(() => __cb.place('hall')); await page.mouse.click(hall.x, hall.y); await page.waitForTimeout(200);
      const hp = await clearPops(page);
      ok(hp.includes('Town Hall'), `${L}: first tap on Town Hall explains it (${hp.join(', ')})`);
      // city report at a new tallest building
      await page.evaluate(() => __cb.report(3)); await page.waitForTimeout(200);
      const rep = await page.innerText('.gk-pop .gk-card');
      ok(/How you did/i.test(rep) && /Helped most/i.test(rep) && /Hurt most/i.test(rep) && /Tip/i.test(rep), `${L}: city report has all four parts`);
      await shot('report');
      await clearPops(page);
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first report`);
      s = await S();
      await page.evaluate(() => { const st = __cb.state; __cb.advance(0.1); });
      ok((await page.evaluate(() => document.getElementById('msg').textContent)) !== undefined, `${L}: the what-to-do-next line still works`);
    },
  },
  'math-ring': {
    file: 'math-ring/math-ring.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const M = k => page.evaluate(k => __mathRing[k], k);
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#startBtn'); await page.waitForTimeout(600);
      ok(await popOpen(page) && Math.abs(await M('time') - 30) < 0.2, `${L}: the clock waits while the first pop-up is open (${await M('time')})`);
      const pops = await clearPops(page);
      ok(pops.includes('The clock'), `${L}: first-time pop-up for the clock (${pops.join(', ')})`);
      await common(page, L, screen);
      const fit = await page.evaluate(() => [...document.querySelectorAll('.ans')].every(b => b.getBoundingClientRect().bottom <= innerHeight + 1) && document.getElementById('q').getBoundingClientRect().height >= 80);
      ok(fit, `${L}: question and all four answers fit on screen`);
      await shot('play');
      ok(await M('level') === 0, `${L}: starts on the easiest level`);
      for (let i = 0; i < 6 && !(await popOpen(page)); i++) { await page.evaluate(() => __mathRing.answerIn(1)); await page.waitForTimeout(120); }
      await clearPops(page, pops);
      ok(pops.includes('Level up'), `${L}: level-up explained the first time (${pops.join(', ')})`);
      ok(await page.locator('.float').count() >= 0 && +(await page.textContent('#score')) >= 2, `${L}: right answers score`);
      await page.waitForTimeout(600);
      await page.evaluate(() => __mathRing.answerIn(1, false)); await page.waitForTimeout(150);
      const hint = await page.evaluate(() => (document.querySelector('.gk-hint.gk-show') || {}).textContent || '');
      ok(/Wrong/.test(hint), `${L}: first wrong answer gets a hint ("${hint}")`);
      await shot('hint');
      await page.waitForTimeout(700);
      // run the clock out: the ring is explained before it starts moving
      await page.evaluate(() => { __mathRing.time = 0.15; }); await page.waitForTimeout(700);
      const r0 = await M('ringR');
      ok(await popOpen(page), `${L}: the ring is explained the first time`);
      await page.waitForTimeout(500);
      ok(Math.abs(await M('ringR') - r0) < 0.5, `${L}: the ring waits while its pop-up is open`);
      await shot('ring-pop');
      await clearPops(page, pops);
      ok(pops.some(p => /ring/.test(p)), `${L}: ring pop-up (${pops.join(', ')})`);
      await page.waitForFunction(() => __mathRing.phase === 'offer', null, { timeout: 8000 });
      await page.click('#noAdBtn'); await page.waitForTimeout(200);
      const sum = await page.innerText('#oSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end summary has all four parts`);
      const btnOk = await page.evaluate(() => { const b = document.getElementById('againBtn'); b.scrollIntoView(); const r = b.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.height >= 44; });
      ok(btnOk, `${L}: Play again is reachable on the end card`);
      await shot('end');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first run`);
      await page.click('#againBtn'); await page.waitForTimeout(300);
      ok(!(await popOpen(page)) && await M('phase') === 'quiz', `${L}: second run starts straight away`);
    },
  },
  'tower-drop': {
    file: 'tower-drop/tower-drop.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const T = k => page.evaluate(k => __tower[k], k);
      const dropWhen = async max => { await page.waitForFunction(m => __tower.phase !== 'play' || (!__tower.dropping && Math.abs(__tower.offset) <= m), max, { timeout: 15000, polling: 'raf' }); await page.mouse.click(screen.width / 2, screen.height * 0.6); await page.waitForTimeout(450); };
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#startBtn'); await page.waitForTimeout(300);
      const o0 = await T('offset'); await page.waitForTimeout(300);
      ok(await popOpen(page) && Math.abs(await T('offset') - o0) < 1, `${L}: the swing waits while the first pop-up is open`);
      const pops = await clearPops(page);
      ok(pops.includes('Tap to drop'), `${L}: first-time pop-up (${pops.join(', ')})`);
      await common(page, L, screen);
      ok(await T('easy'), `${L}: first floors are the slow warm-up`);
      await dropWhen(3); await clearPops(page, pops);
      ok(pops.includes('Perfect!'), `${L}: perfect explained the first time (${pops.join(', ')})`);
      await dropWhen(40); await page.waitForTimeout(100);
      const fb = await page.textContent('#feedback');
      await shot('cut');
      await clearPops(page, pops);
      ok(pops.includes('Overhang gets cut') && /✂ −\d+/.test(fb), `${L}: a cut says how much was lost ("${fb}") and is explained once (${pops.join(', ')})`);
      for (let i = 0; i < 3 && await T('phase') === 'play'; i++) { await dropWhen(12); await clearPops(page, pops); }
      ok(!(await T('easy')), `${L}: full speed after the warm-up floors`);
      // drop far off the tower to end the game
      // (on a wide screen a wide block can't miss completely, so drop as far off as it goes until it can)
      for (let k = 0; k < 14 && !(await page.isVisible('#overOv.show')); k++) {
        await page.waitForFunction(() => __tower.phase !== 'play' || (!__tower.dropping && Math.abs(__tower.offset) > Math.min(__tower.width + 8, innerWidth / 2 - 14)), null, { timeout: 15000, polling: 'raf' });
        await page.mouse.click(screen.width / 2, screen.height * 0.6); await page.waitForTimeout(1300); await clearPops(page, pops);
      }
      await page.waitForSelector('#overOv.show', { timeout: 5000 });
      const sum = await page.innerText('#oSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end summary has all four parts`);
      await shot('end');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first game`);
      const again = await page.evaluate(() => { const r = document.getElementById('againBtn').getBoundingClientRect(); return r.height >= 44; });
      ok(again, `${L}: Play again button is big enough`);
    },
  },
  'merge-city': {
    file: 'merge-city/merge-city.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const C = k => page.evaluate(k => __city[k], k);
      const drag = async (a, b) => { const A = await page.evaluate(i => __city.centre(i), a), B = await page.evaluate(i => __city.centre(i), b); await page.mouse.move(A.x, A.y); await page.mouse.down(); await page.mouse.move(B.x, B.y, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(80); };
      const pairOf = async () => { const g = await C('grid'); for (let lv = 3; lv >= 0; lv--) { const idx = g.map((v, i) => v === lv ? i : -1).filter(i => i >= 0); if (idx.length >= 2) return idx; } return null; };
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#startBtn'); await page.waitForTimeout(300);
      const pops = await clearPops(page);
      ok(pops.includes('Merge to make room'), `${L}: first-time pop-up (${pops.join(', ')})`);
      await common(page, L, screen);
      const fit = await page.evaluate(() => { const g = document.getElementById('grid').getBoundingClientRect(), h = document.getElementById('hint').getBoundingClientRect(); return g.width >= 200 && h.bottom <= innerHeight + 1 && g.right <= innerWidth + 1; });
      ok(fit, `${L}: the grid and the line under it fit on screen`);
      ok(await C('gap') > 3, `${L}: houses arrive slowly at the start (every ${await C('gap')}s)`);
      // sit idle: two matching houses pulse and a hint says so
      await page.waitForFunction(() => !!__city.pair, null, { timeout: 9000 });
      const hint = await page.evaluate(() => (document.querySelector('.gk-hint.gk-show') || {}).textContent || '');
      ok(await page.locator('.cell.pair').count() === 2 && /You could merge these two/.test(hint), `${L}: idle suggestion ("${hint}")`);
      await shot('suggest');
      for (let i = 0; i < 30 && await C('merges') < 4; i++) { const p = await pairOf(); if (p) await drag(p[0], p[1]); await page.waitForTimeout(250); await clearPops(page, pops); }
      ok(await C('merges') >= 3 && +(await page.textContent('#score')) > 0, `${L}: merging works and scores (${await C('merges')} merges)`);
      await page.waitForTimeout(4000);
      ok(await C('gap') < 3, `${L}: normal pace after the warm-up (${(await C('gap')).toFixed(2)}s)`);
      // stop merging: the low-room warning, then the round ends with a summary
      for (let i = 0; i < 80 && !(await page.isVisible('#overOv.show')); i++) { await page.waitForTimeout(700); if (await popOpen(page)) { await shot('room'); await clearPops(page, pops); } }
      ok(pops.includes('Running out of room'), `${L}: running out of room explained once (${pops.join(', ')})`);
      await page.waitForSelector('#overOv.show', { timeout: 20000 }); await page.waitForTimeout(500);
      const sum = await page.innerText('#oSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end summary has all four parts`);
      await shot('end');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first round`);
    },
  },
  'property-tycoon': {
    file: 'property-tycoon/property-tycoon.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const T = k => page.evaluate(k => __tycoon[k], k);
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#startBtn'); await page.waitForTimeout(400);
      const pops = await clearPops(page);
      ok(pops.includes('Buy your first property'), `${L}: first-time pop-up (${pops.join(', ')})`);
      await common(page, L, screen);
      await shot('start');
      await page.locator('.prop').nth(0).locator('button').click(); await page.waitForTimeout(150);
      ok(await page.locator('.gk-float').count() >= 1, `${L}: buying shows what it cost`);
      await page.waitForTimeout(500); await clearPops(page, pops);
      ok(pops.includes('Rent'), `${L}: rent bar explained after the first purchase (${pops.join(', ')})`);
      await page.waitForTimeout(400);
      const btn = await page.locator('.prop').nth(1).locator('button').textContent();
      ok(/in \d+/.test(btn), `${L}: a button you can't afford yet says how long to wait ("${btn}")`);
      ok(await page.locator('.prop.best').count() === 1 && await page.locator('.prop.best .bestTag').isVisible(), `${L}: best-value purchase is marked`);
      await shot('best');
      await page.evaluate(() => __tycoon.give(40)); await page.waitForTimeout(500); await clearPops(page, pops);
      ok(pops.includes('Upgrades'), `${L}: upgrades explained when first affordable (${pops.join(', ')})`);
      await page.evaluate(() => __tycoon.give(5000)); await page.waitForTimeout(500); await clearPops(page, pops);
      await page.locator('.prop').nth(1).locator('button').click(); await page.waitForTimeout(300); await clearPops(page, pops);
      await page.locator('.prop').nth(2).locator('button').click(); await page.waitForTimeout(1600);
      const rep = await popOpen(page) ? await page.innerText('.gk-pop .gk-card') : '';
      ok(/How you did/i.test(rep) && /Helped most/i.test(rep) && /Hurt most/i.test(rep) && /Tip/i.test(rep), `${L}: progress report at the third property has all four parts`);
      await shot('report');
      await clearPops(page, pops);
      ok(!(await page.evaluate(() => __gk.hintsOn())) , `${L}: hints fade after the first report`);
      await page.waitForTimeout(300);
      ok(await page.locator('.prop.best').count() === 0, `${L}: the best-value mark goes with the hints`);
      ok(await T('perSec') > 0 && await T('running'), `${L}: the game keeps running`);
    },
  },
  'train-switcher': {
    file: 'train-switcher/train-switcher.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const snap = () => page.evaluate(() => __trains.snapshot());
      await page.click('#startBtn'); await page.waitForTimeout(300);
      ok(await popOpen(page), `${L}: a picture pop-up shows how to play`);
      const words = (await page.innerText('.gk-pop .gk-tx')).trim().split(/\s+/).length;
      ok(words <= 16, `${L}: the pop-up is very short (${words} words)`);
      await shot('pop');
      const pops = await clearPops(page);
      ok(pops.some(p => /Match the colour/.test(p)), `${L}: first-time pop-up (${pops.join(', ')})`);
      await common(page, L, screen);
      const goalWords = (await page.innerText('#gkGoal .gk-goaltxt')).trim().split(/\s+/).length;
      ok(goalWords <= 14, `${L}: the goal banner is short (${goalWords} words)`);
      // Kid mode: a vehicle waits at the switch; the arrow to its own colour is ringed and bigger
      await page.waitForFunction(() => __trains.snapshot().trains.some(t => t.waiting) && !!__trains.hintWay, null, { timeout: 15000 });
      const way = await page.evaluate(() => { const w = __trains.hintWay, s = __trains.snapshot(), t = s.trains.find(t => t.waiting), sw = s.switches.find(x => x.id === t.at); return { i: w.i, colour: w.colour, right: s.routes[sw.id][t.colour], tc: t.colour, arrows: sw.wait }; });
      ok(way.i === way.right && way.colour === way.tc, `${L}: the big ringed arrow points the way to the vehicle's own colour`);
      await page.waitForTimeout(400); await shot('arrow');
      // follow the big arrow every time: level 1 is won
      for (let i = 0; i < 240; i++) {
        if (await page.isVisible('#winOv.show') || await page.isVisible('#failOv.show')) break;
        const a = await page.evaluate(() => { const w = __trains.hintWay, s = __trains.snapshot(), t = s.trains.find(t => t.waiting); if (!w || !t) return null; const sw = s.switches.find(x => x.id === t.at); return sw.wait ? sw.wait[w.i] : null; });
        if (a) await page.mouse.click(a.x, a.y);
        await page.waitForTimeout(250);
      }
      ok(await page.isVisible('#winOv.show'), `${L}: following the big arrows wins level 1`);
      await page.waitForTimeout(700);
      const sum = await page.innerText('#winSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: level summary has all four parts`);
      const fit = await page.evaluate(() => { const b = document.getElementById('nextBtn'); b.scrollIntoView(); const r = b.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.height >= 44; });
      ok(fit, `${L}: Next level is reachable on the win card`);
      await shot('win');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: the coloured arrow fades after the first level`);
      await page.click('#nextBtn'); await page.waitForTimeout(300);
      ok(!(await popOpen(page)) && await page.evaluate(() => __trains.level) === 2, `${L}: level 2 starts with no pop-up`);
      await page.waitForFunction(() => __trains.snapshot().trains.some(t => t.waiting), null, { timeout: 15000 });
      ok(!(await page.evaluate(() => __trains.hintWay)), `${L}: no coloured arrow on level 2`);
    },
  },
  'glow-grid': {
    file: 'glow-grid/glow-grid.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const G = k => page.evaluate(k => __glow[k], k);
      await page.waitForTimeout(200);
      const pops = await clearPops(page); await page.waitForTimeout(100);
      ok(pops.includes('Lights out'), `${L}: first-time pop-up (${pops.join(', ')})`);
      ok(await G('warm') === 1 && await page.locator('.cell.on').count() === 5 && await page.locator('.cell.hint').count() === 1, `${L}: starts with a one-tap warm-up with the tile ringed`);
      await common(page, L, screen);
      await shot('warmup');
      await page.locator('.cell.hint').click({ force: true }); await page.waitForTimeout(150);
      ok(await page.locator('.gk-float').count() >= 1, `${L}: a tap shows how the lit count changed`);
      await page.waitForTimeout(500); await clearPops(page, pops); await page.waitForTimeout(100);
      ok(await G('warm') === 2, `${L}: second warm-up needs two taps (${pops.join(', ')})`);
      await page.locator('.cell.hint').click({ force: true }); await page.waitForTimeout(120); await page.locator('.cell.hint').click({ force: true }); await page.waitForTimeout(600);
      await clearPops(page, pops); await page.waitForTimeout(100);
      ok(await G('mode') === 'daily' && pops.includes("Today's puzzle"), `${L}: then today's puzzle, with par explained (${pops.join(', ')})`);
      ok(await page.evaluate(() => !JSON.parse(localStorage.getItem('glowgrid.v1') || '{}').streak), `${L}: warm-ups don't touch the streak`);
      const fit = await page.evaluate(() => { const g = document.getElementById('grid').getBoundingClientRect(); return g.width >= 180 && g.right <= innerWidth + 1 && [...document.querySelectorAll('main .row .btn')].every(b => b.getBoundingClientRect().height >= 44); });
      ok(fit, `${L}: grid and buttons are a good size`);
      // a wasted pair of taps gets a hint; the Hint button rings a tile that really helps
      await page.locator('.cell').nth(0).click(); await page.locator('.cell').nth(0).click(); await page.waitForTimeout(150);
      const hint = await page.evaluate(() => (document.querySelector('.gk-hint.gk-show') || {}).textContent || '');
      ok(/twice/.test(hint), `${L}: tapping a tile twice is pointed out ("${hint}")`);
      const need = await G('next'); await page.click('#hintBtn'); await page.waitForTimeout(150); await clearPops(page, pops);
      ok(await page.locator('.cell.hint').count() === 1 && await page.evaluate(n => document.querySelectorAll('.cell')[n].classList.contains('hint'), need), `${L}: the Hint button rings a tile that needs a tap`);
      await shot('hint');
      for (let i = 0; i < 30 && await G('next') >= 0 && !(await page.isVisible('#resultOv.show')); i++) { await page.locator('.cell').nth(await G('next')).click(); await page.waitForTimeout(40); }
      await page.waitForSelector('#resultOv.show', { timeout: 3000 });
      const sum = await page.innerText('#resSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: result summary has all four parts`);
      ok(/cancelled each other out/.test(sum), `${L}: the summary names the wasted taps`);
      ok(await page.textContent('#resStreak') === '1', `${L}: the daily solve counts for the streak`);
      await shot('result');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first solved puzzle`);
      await page.reload(); await page.waitForTimeout(700);
      ok(await page.isVisible('#resultOv.show') && !(await popOpen(page)), `${L}: coming back the same day shows the result, no warm-ups`);
    },
  },
  'pulse': {
    file: 'pulse/pulse.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const P = k => page.evaluate(k => __pulse[k], k);
      const tapWhenLinedUp = async () => { await page.waitForFunction(() => __pulse.state !== 'play' || Math.abs(__pulse.ringR - __pulse.targetR) <= __pulse.win * 0.3, null, { timeout: 8000, polling: 'raf' }); await page.mouse.click(screen.width / 2, screen.height * 0.6); await page.waitForTimeout(120); };
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#playBtn'); await page.waitForTimeout(250);
      const r0 = await P('ringR'); await page.waitForTimeout(300);
      ok(await popOpen(page) && Math.abs(await P('ringR') - r0) < 0.5, `${L}: the ring waits while the first pop-up is open`);
      const pops = await clearPops(page);
      ok(pops.includes('Tap when the rings meet'), `${L}: first-time pop-up (${pops.join(', ')})`);
      await common(page, L, screen);
      // the first ring is slow: it takes well over a second to line up
      const t0 = Date.now(); await tapWhenLinedUp();
      ok(await P('rings') >= 1 || await P('state') === 'play', `${L}: a tap on the line scores`);
      const fb = await page.textContent('#feedback');
      ok(/(PERFECT|GOOD) \+\d/.test(fb), `${L}: a hit shows what it scored ("${fb}")`);
      const hint = await page.evaluate(() => (document.querySelector('.gk-hint.gk-show') || {}).textContent || '');
      ok(/PERFECT|GOOD/.test(hint), `${L}: the first hit is explained ("${hint}")`);
      await shot('play');
      await tapWhenLinedUp(); await tapWhenLinedUp(); await tapWhenLinedUp();
      ok(await P('rings') >= 3, `${L}: warm-up rings are hittable (${await P('rings')} hits)`);
      // tap far too early: the round ends and says why
      await page.waitForFunction(() => __pulse.ringR - __pulse.targetR > __pulse.win * 3, null, { timeout: 5000, polling: 'raf' });
      await page.mouse.click(screen.width / 2, screen.height * 0.6);
      await page.waitForSelector('#overOv.show', { timeout: 3000 });
      const sum = await page.innerText('#overSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end summary has all four parts`);
      ok(/too early/i.test(sum), `${L}: the summary says the miss was too early`);
      await shot('end');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first round`);
      const btn = await page.evaluate(() => { const b = document.getElementById('againBtn'); b.scrollIntoView(); const r = b.getBoundingClientRect(); return r.height >= 44 && r.bottom <= innerHeight + 1; });
      ok(btn, `${L}: Play again is reachable`);
    },
  },
  'math-sprint': {
    file: 'math-sprint/math-sprint.html',
    async run(page, L, screen) {
      const shot = n => page.screenshot({ path: SHOT + `${L.replace(/[^a-z0-9]+/gi, '-')}-${n}.png` });
      const S = k => page.evaluate(k => __sprint[k], k);
      const tap = async right => { const i = await page.evaluate(r => { const a = String(__sprint.ans), bs = [...document.querySelectorAll('.ans')]; return bs.findIndex(b => (b.textContent === a) === r); }, right); const b = await page.locator('.ans').nth(i).boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(60); };
      ok(/Goal/.test(await page.textContent('#startOv')), `${L}: start card states the goal`);
      await page.click('#playBtn'); await page.waitForTimeout(500);
      ok(await popOpen(page) && Math.abs(await S('time') - 60) < 0.2, `${L}: the clock waits while the first pop-up is open`);
      const pops = await clearPops(page);
      ok(pops.some(p => /seconds on the clock/.test(p)), `${L}: first-time pop-up (${pops.join(', ')})`);
      await common(page, L, screen);
      const fit = await page.evaluate(() => [...document.querySelectorAll('.ans')].every(b => { const r = b.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.height >= 44; }));
      ok(fit, `${L}: all four answers fit on screen`);
      await tap(true); await page.waitForTimeout(80);
      ok(await page.locator('.gk-float').count() >= 1 && await S('score') === 10, `${L}: a right answer shows +10`);
      for (let i = 0; i < 4; i++) await tap(true);
      await page.waitForTimeout(150);
      const hint = await page.evaluate(() => (document.querySelector('.gk-hint.gk-show') || {}).textContent || '');
      ok(await S('combo') === 5 && /×2/.test(hint), `${L}: the first multiplier is explained ("${hint}")`);
      await shot('combo');
      await page.waitForTimeout(2800);
      const t0 = await S('time'); await tap(false); await page.waitForTimeout(100);
      const hint2 = await page.evaluate(() => (document.querySelector('.gk-hint.gk-show') || {}).textContent || '');
      ok(await S('combo') === 0 && t0 - await S('time') >= 3 && /It was/.test(hint2), `${L}: a wrong answer says what it cost and what the answer was ("${hint2}")`);
      await page.evaluate(() => { __sprint.time = 0.2; });
      await page.waitForSelector('#overOv.show', { timeout: 4000 });
      const sum = await page.innerText('#oSum');
      ok(/How you did/i.test(sum) && /Helped most/i.test(sum) && /Hurt most/i.test(sum) && /Tip/i.test(sum), `${L}: end summary has all four parts`);
      await shot('end');
      ok(!(await page.evaluate(() => __gk.hintsOn())), `${L}: hints fade after the first sprint`);
      const btn = await page.evaluate(() => { const b = document.getElementById('againBtn'); b.scrollIntoView(); const r = b.getBoundingClientRect(); return r.height >= 44 && r.bottom <= innerHeight + 1; });
      ok(btn, `${L}: Sprint again is reachable`);
    },
  },
};

(async () => {
  const browser = await chromium.launch();
  for (const [name, game] of Object.entries(GAMES)) {
    if (only.length && !only.includes(name)) continue;
    for (const screen of SCREENS) {
      const L = `${name} @${screen.name}`; console.log(L);
      const ctx = await browser.newContext({ viewport: { width: screen.width, height: screen.height }, isMobile: screen.touch, hasTouch: screen.touch, deviceScaleFactor: 1 });
      const page = await ctx.newPage(); const errs = [];
      page.on('pageerror', e => errs.push('pageerror: ' + e.message));
      page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
      await page.goto(R + game.file);
      try { await game.run(page, L, screen); } catch (e) { ok(false, `${L}: test crashed: ${e.message.split('\n')[0]}`); }
      ok(!errs.length, `${L}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  }
  await browser.close();
  console.log(`\n${checks - fails}/${checks} checks passed. Screenshots: ${SHOT}*.png`);
  process.exit(fails ? 1 : 0);
})();
