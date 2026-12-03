'use strict';
// 合併舊網址的紀錄（家長用，2026-12-03 起）：網站換網址後，新網址的瀏覽器存檔是空的開始。
// 這個功能把舊網址匯出的完整存檔「併入」目前存檔：作答歷史取聯集，目前這台已有的作答一筆都不改。
// 不改任何儲存鍵或格式；寫入後讀回驗證，失敗就不動目前存檔。

// 只保留目前存檔的值，不從舊檔補回：進行中的回合、題目池，以及錢包相關（餘額、收支簿、已購物品、裝備）。
// 錢包在新網址已由家長調整過，合併只補「作答與學習歷史」，不動任何餘額。
const LEGACY_MERGE_KEEP = new Set(['active', 'battle', 'practicePool', 'walletRecoveries', 'math',
  'rewardJournal', 'owned', 'equipment', 'gear']);

function legacyMergeKey(x) {
  if (x && typeof x === 'object' && !Array.isArray(x)) {
    for (const k of ['id', 'key', 'mission', 'set']) if (typeof x[k] === 'string') return k + ':' + x[k];
  }
  return 'json:' + JSON.stringify(x);
}

function legacyMergeValue(oldV, curV, key, path) {
  if (curV === undefined) return LEGACY_MERGE_KEEP.has(key) ? undefined : structuredClone(oldV);
  if (oldV === undefined || oldV === null || curV === null) return curV;
  if (LEGACY_MERGE_KEEP.has(key)) return curV;
  // 數字（寶石、金幣、關卡等）一律以目前存檔為準。
  if (typeof curV === 'number' || typeof oldV === 'number') return curV;
  if (Array.isArray(curV) && Array.isArray(oldV)) {
    // 固定長度的數字陣列（例如裝備等級）以目前存檔為準。
    if (curV.every(v => typeof v === 'number') && oldV.every(v => typeof v === 'number')) return curV;
    const out = new Map();
    for (const x of oldV) out.set(legacyMergeKey(x), structuredClone(x));
    for (const x of curV) out.set(legacyMergeKey(x), x);
    return [...out.values()];
  }
  if (typeof curV === 'object' && typeof oldV === 'object' && !Array.isArray(curV) && !Array.isArray(oldV)) {
    // 有 id 的物件是一筆紀錄，整筆以目前存檔為準，不混合欄位。
    if (typeof curV.id === 'string' || typeof oldV.id === 'string') return curV;
    const out = {};
    for (const k of new Set([...Object.keys(oldV), ...Object.keys(curV)])) {
      if (k === 'active') { if (Object.hasOwn(curV, k)) out[k] = curV[k]; continue; }
      const v = legacyMergeValue(oldV[k], curV[k], k, path + '.' + k);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  return curV;
}

function legacyMergeState(current, legacy) {
  return legacyMergeValue(legacy, current, '', '');
}

// 同 storage-recovery 的作答比對：目前存檔的每一筆作答，合併後都要原封不動存在。
function legacyMergeRows(s) {
  const m = new Map();
  (function visit(x, id = '') {
    if (!x || typeof x !== 'object') return;
    id = typeof x.id === 'string' ? x.id : id;
    if (Array.isArray(x.rows)) for (const r of x.rows) m.set(JSON.stringify([id, r.q ?? r.turn, r.attempt ?? 1, r.time ?? null]), JSON.stringify(r));
    for (const [k, y] of Object.entries(x)) if (k !== 'rows') visit(y, id);
  })(s);
  return m;
}

function legacyMergeCheck(current, merged) {
  if (!valid(merged)) return '合併後的存檔格式檢查沒有通過';
  const after = legacyMergeRows(merged);
  for (const [k, row] of legacyMergeRows(current)) if (after.get(k) !== row) return '合併後少了目前的作答';
  if (merged.gems !== current.gems || merged.campaign?.coins !== current.campaign?.coins || merged.expansion?.twd !== current.expansion?.twd) return '合併後寶石或金幣不一致';
  return '';
}

function legacyMergeParse(text) {
  const v = JSON.parse(text);
  const state = v && v.meta && v.meta.format === 'tingzhen-sync' ? v.state : v;
  if (!state || !Array.isArray(state.sessions) || !valid(state)) throw Error('invalid');
  return state;
}

async function legacyMergeRun() {
  let legacy;
  try { legacy = legacyMergeParse($('#legacyMergeText').value); }
  catch { note('舊存檔格式不符，目前存檔未更動。'); return; }
  const before = JSON.parse(JSON.stringify(S));
  const merged = legacyMergeState(before, legacy);
  const error = legacyMergeCheck(before, merged);
  if (error) { note(error + '，目前存檔未更動。'); return; }
  const added = merged.sessions.length - before.sessions.length;
  if (!confirm('將併入舊網址的紀錄：英文練習 ' + added + ' 回、國文 ' +
      ((merged.chinese?.runs?.length || 0) - (before.chinese?.runs?.length || 0)) + ' 回。目前的作答、寶石與金幣都不變。確定合併？')) return;
  try {
    if (!window.DurableStore) throw Error('durable_unavailable');
    await DurableStore.replace(JSON.stringify(merged));
    S = merged; saving = true; loadValidationFailed = false; originalSaveRaw = JSON.stringify(merged);
    await DurableStore.flush();
    const check = JSON.parse(await DurableStore.readBack());
    if (legacyMergeCheck(before, check) || check.sessions.length !== merged.sessions.length) throw Error('readback');
    page('archive');
    note('已併入舊網址的紀錄，並讀回驗證成功。');
  } catch {
    note('合併尚未驗證成功；請保留分頁與兩份 JSON 備份，先不要繼續練習。');
  }
}

async function legacyMergeFile(el) {
  const f = el.files[0]; if (!f) return;
  if (f.size > 60000000) { note('檔案超過60MB，目前存檔未更動。'); return; }
  try { $('#legacyMergeText').value = await f.text(); note('已讀取，請按「檢查並合併」。'); }
  catch { note('讀檔失敗，可改貼上 JSON 文字。'); }
}

const legacyMergeArchiveBase = archive;
archive = function () {
  legacyMergeArchiveBase();
  // 放在「完整存檔」區塊裡（家長管理頁會重新排版，只保留這個區塊）。
  const host = document.getElementById('importText')?.closest('.panel');
  if (!host) return;
  host.insertAdjacentHTML('beforeend', '<details id="legacy-merge-panel"><summary>合併舊網址的紀錄（換網址後用，家長用）</summary>' +
    '<p class="muted">網站換網址後，舊網址的作答不會自動出現。請在舊網址的「家長管理」按「匯出完整存檔 JSON」，再到這裡選擇那個檔案。' +
    '合併只會加入舊紀錄，目前這台的作答一筆都不改，寶石、金幣與裝備維持目前的數字。合併前請先按上方「匯出完整存檔」備份。</p>' +
    '<label for="legacyMergeFile">選擇舊網址的存檔 JSON</label><input type="file" id="legacyMergeFile" accept=".json,application/json" onchange="legacyMergeFile(this)">' +
    '<textarea id="legacyMergeText" aria-label="舊存檔 JSON 文字"></textarea><div class="actions">' + btn('檢查並合併', 'legacyMergeRun()') + '</div></details>');
};
