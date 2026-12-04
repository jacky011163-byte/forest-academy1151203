'use strict';
// 2026-12-02 答錯教學說明補強（家長要求「答錯後的教學說明要清楚」）。
// 原則：每題有「為什麼是這個答案」的一句話、一句容易記的口訣、一個短例句。
// 1. （舊）原卷題原本只有「本題考點：…本題選「X」」的通用說明（87 題）與 Unit 30 三題，改成逐題說明。
// 2. 沒有老師卡的文法題：依題目內容對到既有老師卡；題目池題目用自己的 helper（口訣＋例句）。
// 3. 單字答錯：多給「你選的字是什麼意思」、拼字差在哪、拆音節與例句。
// 4. 閱讀答錯：依題型給解題方法（細節、主旨、推論、指涉…）。

// ---- 1. 逐題說明：[說明, 老師卡 key（空字串＝用下面的口訣／例句）, 口訣, 例句]
const TEACH_FIX_SOURCES = {};
const TF_IT = ['', 'It 先當替身站前面，真正的主詞是後面的 to＋原形。', 'It is important to drink water.'];
const TF_IMP = ['', '沒有主詞、叫人去做：原形動詞開頭。「…, and」＝就會；「…, or」＝否則。', 'Hurry up, or you will be late.'];
const TF_STOP = ['', 'stop＋V-ing＝停掉正在做的事；stop＋to＋原形＝停下來去做另一件事。', 'Stop talking! / He stopped to drink some water.'];
const TF_CAN_WAIT = ['', 'be good at（介系詞）＋V-ing；can’t wait to＋原形（等不及要…）。', 'I am good at singing. I can’t wait to see you.'];
const TF_PAST_PROG = ['', '過去某一刻「正在做」：was／were＋V-ing。', 'I was reading when Mom came home.'];
const TF_ASK_NOT = ['request'];
const TEACH_FIXES = {
};
function teachFixFor(q) {
  const id = String(q?.[4] || '');
  const m = id.match(/^(.+):(\d+)$/);
  if (m) for (const [k, src] of Object.entries(TEACH_FIX_SOURCES)) if (m[1] === src) return TEACH_FIXES[k + ':' + m[2]] || null;
  return TEACH_FIXES[id] || null;
}
(function applyTeachFixes() {
  const patch = raw => { const f = teachFixFor([null, null, null, null, raw.id]); if (f) raw.explain = f[0]; };
  try { EXAM_QUESTIONS.forEach(patch); } catch (e) { console.warn('說明補強：原卷題', e); }
  try { UNIT30_REVIEWED.questions.forEach(patch); } catch (e) { console.warn('說明補強：Unit 30', e); }
})();

// ---- 2. 老師卡對應
const TEACH_EXTRA_TALK = {
  'did-base': {
    talk: 'did／didn’t 已經把「過去」帶走了，後面的動詞要回到原形，不能再加 -ed 或變過去式。',
    chant: 'did 背過去，動詞回原形。',
    steps: ['看到 did 或 didn’t。', '後面的動詞用原形（went → go、cleaned → clean）。'],
    good: 'Ben didn’t go to school. / Did you eat breakfast?',
    bad: 'Lily didn’t cleaned her room. → didn’t 後面用 clean。'
  },
  'agree': {
    talk: '附和別人「我也是／我也不」：肯定句後用 so 或句尾 too；否定句後用 neither 或句尾 either。so／neither 放句首時，後面是「助動詞＋主詞」，助動詞照前一句的時態。',
    chant: '肯定 so、too；否定 neither、either；句首倒裝助動詞先。',
    steps: ['看前一句是肯定還是否定。', '照前一句的時態選助動詞（be／do／can…）。'],
    good: 'I went there, and so did Tom. / Ben can’t swim. Neither can his sister.',
    bad: 'Neither can’t his sister. → Neither 已是否定，用 can。'
  },
  'of-agreement': {
    talk: 'Each of、One of 的主詞是 each、one，算單數；Some of、Most of、All of 要看 of 後面：複數名詞用複數動詞，不可數名詞用單數動詞；Both of 一定複數。',
    chant: 'each、one 算單數；some、most 看 of 後面。',
    steps: ['找到 of 前面的字（each／one／some／most／both）。', 'each、one → 單數；some、most → 看 of 後的名詞。'],
    good: 'Each of the boys has a bag. / Most of the water is cold.',
    bad: 'One of my cousins live in Tainan. → One 是單數，用 lives。'
  },
  'pronoun': {
    talk: 'her 後面一定要接名詞（her book）；hers 自己就等於 her＋名詞，可以單獨用。by oneself＝靠自己，用反身代名詞 himself、herself。',
    chant: '所有格要帶名詞，所有格代名詞自己站；靠自己用 -self。',
    steps: ['看空格後面還有沒有名詞。', '有名詞用 her／his；沒有名詞用 hers／his；靠自己用 -self。'],
    good: 'This is her bag. The bag is hers. / He did it by himself.',
    bad: 'The bag is her. → 後面沒有名詞，用 hers。'
  },
  'present-perfect': {
    talk: 'Have you ever…? 問「有沒有做過」，have／has 後面接過去分詞（see → seen、go → gone、eat → eaten）。',
    chant: '有沒有過問 ever，have 後面過去分詞。',
    steps: ['看到 have／has＋ever 或 already。', '動詞用過去分詞。'],
    good: 'Have you ever seen a panda? — Yes, I have.',
    bad: 'Have you ever saw a panda? → 用 seen。'
  },
  'do-does': {
    talk: '一般動詞（live、come、like）的問句和否定句要借 do／does／did；主詞是他、她、一個人時用 does，借了之後動詞回原形。',
    chant: '一般動詞借 do，單數主詞借 does，借完動詞回原形。',
    steps: ['看主詞是不是第三人稱單數。', 'does／doesn’t 後面的動詞用原形。'],
    good: 'Where does your brother live? — He lives in Tainan.',
    bad: 'Where does he lives? → does 後面用 live。'
  }
};
function teachRegexKey(q) {
  const stem = String(q?.[0] || ''), ans = String(q?.[2] || ''), all = [stem, ...(q?.[1] || []), ans, q?.[3], q?.[8]?.topic].join(' ');
  const has = k => Object.hasOwn(TEACHER_TALK, k) ? k : null;
  if (/\bdidn[’']t\s+_{2,}|\bdid\s+(?:not\s+)?(?:I|you|he|she|we|they|it|[A-Z][a-z]+)\s+_{2,}|didn[’']t \w+ed\b/.test(stem)) return 'did-base';
  if (/\b(?:neither|either)\b|附和/i.test(all) || /\bso\s+_{2,}\s+(?:I|you|he|she|we|they|[A-Z][a-z]+)\b/.test(stem)) return 'agree';
  if (/\b(?:each|one|most|some|both|all) of\b/i.test(stem) && /單數|複數|動詞/.test(all)) return 'of-agreement';
  if (/\b(?:hers|his|himself|herself|mine|yours)\b/i.test(ans) || /反身代名詞|所有格代名詞/.test(all)) return 'pronoun';
  if (/\bhave you ever\b|過去分詞/i.test(all)) return 'present-perfect';
  if (/^(?:to|for)$/i.test(ans) && /\b(?:gave|give|sent|send|show|bought|buy|made|make|cook|lend|pass)\b/i.test(stem)) return has('giving');
  if (/^on$/i.test(ans) && /\bspen[dt]s?\b/i.test(stem) || /\b(?:spent|took)\b/i.test(ans + ' ' + stem) && /spend|spent|took|花/.test(all)) return has('spend');
  if (/\b(?:sound|sounds|look|looks|feel|felt|smell|smells|taste|tastes)\b[^.?!]{0,8}_{2,}/i.test(stem)) return has('linking');
  if (/\bone(?:s)?\b|\bit\b/i.test(ans) && /one／ones|ones|同類/.test(all)) return has('u32-one');
  if (/\bon foot\b|\bby (?:bus|car|train|bike)\b/i.test(all)) return has('transport');
  if (/\b(?:fewer|less)\b/i.test(ans) || /\w+er\b|\bmore \w+/i.test(ans) && /\bthan\b|兩/.test(all)) return has('comparison');
  if (/\b(?:the )?(?:most \w+|\w+est)\b/i.test(ans) && /\bof (?:all|the)\b|最/.test(all)) return has('superlative');
  if (/(?:ly|well|late|hard|fast)$/i.test(ans) && /副詞/.test(all)) return 'adverb-how';
  if (/\b(?:do|does)\b/i.test(ans) && /第三人稱|借 does|疑問句/.test(all) || /\b(?:do|does|doesn[’']t|don[’']t)\s+(?:\w+\s+){0,2}_{2,}/i.test(stem) && /^[a-z]+$/i.test(ans)) return 'do-does';
  return null;
}
TEACH_EXTRA_TALK['adverb-how'] = {
  talk: '形容詞說「人或東西怎麼樣」，放在名詞前或 be 動詞後；副詞說「動作做得怎麼樣」，修飾動詞。good 的副詞是 well；late、hard、fast 本身就能當副詞，lately、hardly 意思不一樣。',
  chant: '形容人和物用形容詞，形容動作用副詞；good 變 well。',
  steps: ['找空格在修飾誰：名詞／be 動詞後 → 形容詞。', '修飾動作（speak、drive、shine）→ 副詞。'],
  good: 'She is a careful driver. She drives carefully. / He speaks English well.',
  bad: 'He speaks English good. → 修飾動作用 well。'
};
const teachBeforeKeyFor = teacherKeyFor;
teacherKeyFor = function (q, lesson) {
  const fix = teachFixFor(q);
  if (fix) return fix[1] && (TEACHER_TALK[fix[1]] || TEACH_EXTRA_TALK[fix[1]]) ? fix[1] : null;
  return teachBeforeKeyFor(q, lesson) || teachRegexKey(q);
};
function teachRuleCard(rule, example) {
  return '<section class="grammar-helper-memory teacher-voice"><h3>👩‍🏫 一句記法</h3>' +
    '<p class="grammar-helper-memory-line teacher-voice-chant">📌 口訣：' + E(rule) + '</p>' +
    (example ? '<p class="teacher-voice-good"><b>✓ 這樣說</b>　' + E(example) + '</p>' : '') + '</section>';
}
const teachBeforeMemoryCard = helperMemoryCard;
helperMemoryCard = function (q, lesson) {
  const key = teacherKeyFor(q, lesson);
  if (key && TEACH_EXTRA_TALK[key]) return teacherVoiceCard(TEACH_EXTRA_TALK[key]);
  if (key) return teachBeforeMemoryCard(q, lesson);
  const fix = teachFixFor(q);
  if (fix?.[2]) return teachRuleCard(fix[2], fix[3]);
  const helper = q?.[8]?.helper;
  if (helper?.rule) return teachRuleCard(helper.rule, helper.example);
  return teachBeforeMemoryCard(q, lesson);
};

// ---- 3. 單字答錯：你選的字是什麼、拼字差在哪、例句
let teachWordIndex = null;
function teachWordMeaning(word) {
  if (!teachWordIndex) {
    teachWordIndex = new Map();
    try { for (const w of libraryWordBank()) teachWordIndex.set(wordKey(w[0]), w[1]); } catch (e) { /* 沒有字庫就略過 */ }
  }
  const key = wordKey(word || '');
  return teachWordIndex.get(key) || (typeof dictionaryWord === 'function' ? dictionaryWord(key)?.[1] : '') || '';
}
function teachShortMeaning(m) { return String(m || '').replace(/^\s*(?:[a-z]+\.\s*)+/i, '').split(/[,，;；]/)[0].trim(); }
function teachWordByMeaning(meaning, options) {
  if (!teachWordIndex) teachWordMeaning('');
  const want = String(meaning || '').trim(), short = teachShortMeaning(want);
  for (const [w, m] of teachWordIndex) if (m === want) return w;
  for (const [w, m] of teachWordIndex) if (short && teachShortMeaning(m) === short) return w;
  return '';
}
function teachSyllables(word) {
  const w = String(word || '');
  if (w.length <= 4 || /\s/.test(w)) return '';
  const parts = w.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]|$))?/gi);
  if (!parts || parts.join('') !== w || parts.length < 2) return '';
  return parts.join('·');
}
function teachSpellDiff(typed, right) {
  const a = String(typed || '').trim().toLowerCase(), b = String(right || '').toLowerCase();
  if (!a || a === b) return '';
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  const wrong = a.slice(i, a.length - j), want = b.slice(i, b.length - j);
  if (!want && !wrong) return '';
  return '你拼成 ' + a + '：' + (wrong && want ? '「' + wrong + '」要改成「' + want + '」' : want ? '少了「' + want + '」' : '多了「' + wrong + '」') + '。';
}
function teachWordFeedback(a) {
  const q = questions(a)[a.pos], last = a.rows.at(-1);
  if (!q || !last || last.correct || a.zone !== 1) return '';
  const word = String(q[4] || q[2] || '');
  const meaning = teachShortMeaning(teachWordMeaning(word) || String(q[3] || '').split('＝')[1] || '');
  const lines = [], stem = String(q[0] || '');
  const picked = String(last.answer || '');
  if (q[1]) {
    const pickedMeaning = /[a-z]/i.test(picked) ? teachWordMeaning(picked) : '';
    const pickedWord = !/[a-z]/i.test(picked) ? teachWordByMeaning(picked) : '';
    if (pickedMeaning) lines.push('你選的 ' + picked + '＝' + teachShortMeaning(pickedMeaning) + '，和題目要的意思不同。');
    else if (pickedWord) lines.push('「' + picked + '」是另一個字 ' + pickedWord + ' 的意思。');
  } else {
    const diff = teachSpellDiff(picked, q[2]);
    if (diff) lines.push(diff);
  }
  const syll = teachSyllables(word);
  const examples = typeof wordClozeExamples === 'function' ? wordClozeExamples() : null;
  const ex = examples?.get(wordKey(word))?.sentence;
  const rule = /例句填空|_____/.test(stem) ? '先讀空格前後的字找線索，再選意思放得進句子的字。'
    : q[1] ? '記法：' + word + ' 就是「' + meaning + '」，把字和中文連起來唸三遍。'
    : '記法：' + (syll ? '拆成 ' + syll + ' 一段一段拼。' : '先唸出聲音，再一個字母一個字母拼。');
  return '<section class="teach-word"><h3>👩‍🏫 老師提醒</h3>' + lines.map(l => '<p>' + E(l) + '</p>').join('') +
    '<p class="teach-chant">📌 ' + E(rule) + '</p>' + (ex && !stem.includes(ex) && !String(q[3]).includes(ex) ? '<p class="teach-example">✓ 例句　' + E(ex) + '</p>' : '') + '</section>';
}

// ---- 4. 閱讀答錯：依題型給解題方法
const TEACH_READING_TIPS = [
  [/細節|DETAIL|人物物件位置|SOURCE_READING|GUIDED/i, '細節題：圈出題目的關鍵字，回到文章找同一句，答案常是原句換個說法。'],
  [/主旨|MAIN_IDEA|標題/i, '主旨題：答案要能包住整篇，不是只講其中一段；先看第一句和最後一句。'],
  [/推論|INFERENCE/i, '推論題：文章沒有直接寫，但要能用兩句以上的線索推出來；不能用自己的想法。'],
  [/指涉/, '指涉題：it、they、this 指的通常是前面最近、而且說得通的名詞，把答案放回去讀讀看。'],
  [/順序/, '順序題：找 first、then、after、later、finally 等時間詞，把事情排好。'],
  [/因果/, '因果題：找 because、so、因為、所以，看哪件事造成哪件事。'],
  [/跨句|跨段|INTEGRATION|整合/i, '跨句題：答案要把兩句以上的資訊合起來，先把相關的句子都找出來再比對。'],
  [/規則|條件|規定|NEGATION|FUNCTIONAL/i, '規則題：先找出題目的條件（誰、什麼時候、多少錢），再對照文章的規定一條一條核對。'],
  [/句意|字義|詞義|VOCAB/i, '字義題：把選項放回原句，前後文意思通不通就知道。']
];
function teachReadingTip(skill) {
  const s = String(skill || '');
  return (TEACH_READING_TIPS.find(([re]) => re.test(s)) || [null, '回到原文找能支持答案的那一句，選項要和原文意思一樣，不能多也不能少。'])[1];
}
function teachReadingFeedback(a) {
  const q = questions(a)[a.pos], last = a.rows.at(-1);
  if (!q || !last || last.correct || !a.examReadingText) return '';
  return '<section class="teach-word"><h3>👩‍🏫 解題方法</h3><p class="teach-chant">📌 ' + E(teachReadingTip(q[8]?.subSkill || q[8]?.skill)) + '</p></section>';
}

const teachBeforeQuest = quest;
quest = function () {
  teachBeforeQuest();
  const a = S.active;
  if (!a?.waiting) return;
  const html = a.zone === 1 ? teachWordFeedback(a) : teachReadingFeedback(a);
  if (!html) return;
  const fb = [...document.querySelectorAll('#app .feedback[role="status"]')].at(-1);
  if (fb) fb.insertAdjacentHTML('afterend', html);
};
const teachBeforeRepair = repairScreen;
repairScreen = function () {
  teachBeforeRepair();
  const r = initCampaign().reading;
  const target = r?.rows.filter(x => !x.correct && !r.repairs.includes(x.q))[0];
  if (!target) return;
  const q = r.data.q[target.q], skill = r.poolReadingDetails?.[target.q]?.subSkill || q.subSkill || q.tag;
  document.querySelector('#app .feedback')?.insertAdjacentHTML('afterend',
    '<section class="teach-word"><h3>👩‍🏫 解題方法</h3><p class="teach-chant">📌 ' + E(teachReadingTip(skill)) + '</p></section>');
};

// ---- 5. 國文答錯：補一句記法（題目池題用自己的口訣，其他依題型）
const TEACH_CN_TIPS = [
  [/改錯|錯字/, '逐字唸、想每個字的意思合不合詞義：小心翼翼的「翼」是翅膀，不是希望的「冀」。'],
  [/字音|讀音|注音/, '先想這個詞的意思再讀：同一個字意思不同，讀音也會不同（新鮮 ㄒㄧㄢ／鮮少 ㄒㄧㄢˇ）。'],
  [/字形|寫法|形近/, '從意思找部首：和吃有關用「食」、和手有關用「扌」（尸位素餐＝白吃飯，用「餐」）。'],
  [/成語/, '先說出成語的白話意思，再看句子是好事還壞事、說人還是說物，情境對了才選。'],
  [/修辭|譬喻|排比|借代|轉化|誇飾/, '先找特徵：像、好像、如＝譬喻；同樣句型連用三次＝排比；用相關的東西代替本名＝借代。'],
  [/文言|一字多義|句讀/, '文言一個字常有好幾個意思：先翻成白話，放回句子讀讀看通不通。'],
  [/閱讀|主旨|推論|細節|指涉|因果|順序|句意/, '回到文章找能支持答案的那一句，選項要和原文意思一樣，不多也不少。'],
  [/字義|詞義|意思/, '把選項放回詞語裡讀一遍，最通順的就是答案（事必躬親：躬＝親自）。'],
  [/節|時辰|曆|孟|仲|季|國學|常識|婉/, '同一類的常識整理成一張表一起記（孟、仲、季＝一季的第一、二、三個月）。'],
  [/複句|關係|連接/, '先看關聯詞：雖然…仍然＝讓步；因為…所以＝因果；不但…而且＝遞進。']
];
function teachCnTip(q) {
  if (q?.pool && q.hint) return q.hint;
  const text = [q?.skill, q?.subSkill, q?.dailyCategory, q?.concept, q?.group].join(' ');
  return (TEACH_CN_TIPS.find(([re]) => re.test(text)) || [null, ''])[1];
}
const teachBeforeCnQuiz = cnQuiz;
cnQuiz = function () {
  teachBeforeCnQuiz();
  const r = cnState().active;
  if (!r?.feedback) return;
  const q = r.questions?.[r.pos], last = r.rows?.filter(x => x.q === r.pos).at(-1);
  if (!q || !last || last.correct) return;
  const tip = teachCnTip(q);
  const box = document.querySelector('#app aside.feedback h3')?.parentElement;
  if (tip && box && !box.querySelector('.teach-chant')) {
    const muted = box.querySelector('p.muted');
    const html = '<p class="teach-chant">📌 記法：' + E(tip) + '</p>';
    if (muted) muted.insertAdjacentHTML('beforebegin', html); else box.insertAdjacentHTML('beforeend', html);
  }
};

(function teachStyles() {
  const css = '.teach-word{margin:.75rem 0;padding:.75rem 1rem;border-left:4px solid #6b8f71;background:#eef4ea;border-radius:10px;color:#22352a}' +
    '.teach-word h3{margin:0 0 .35rem;font-size:1rem}.teach-word p{margin:.3rem 0}' +
    '.teach-chant{font-weight:700;background:#fff7dc;border:1px dashed #c9a94f;border-radius:8px;padding:.4rem .6rem;color:#3d2f0a}' +
    '.teach-example{font-family:Georgia,serif}' +
    '.solo-practice .solo-buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}' +
    '.solo-practice .solo-buttons button{width:100%;white-space:normal}';
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
})();
