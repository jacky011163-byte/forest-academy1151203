'use strict';
// Parent-confirmed 2026-11-16: website90, dialogue40; introductory grammar has one focus.
const U30_EMOTION_PRACTICE=[
 ['The game is ___. It makes the children feel excited.','exciting|excited|excite|excitedly','exciting','遊戲造成興奮感，用exciting。'],
 ['We have nothing to do. We feel ___.','boring|bored|bore|boredom','bored','我們感到無聊，用bored。'],
 ['The long film makes us feel bored. It is ___.','boring|bored|bore|boredom','boring','電影令人無聊，用boring。'],
 ['Tom likes the story and wants to read more. The story is ___.','interested|interesting|interest|interests','interesting','故事引起興趣，用interesting。'],
 ['I want to learn more about music. I am ___ in music.','interesting|interested|interest|interests','interested','我對音樂感到有興趣，用interested。'],
 ['The children feel ___ because the fun game is about to begin.','excited|exciting|excite|excitedly','excited','孩子感到興奮，用excited。'],
 ['After running all morning, I feel ___.','tired|tiring|tire|tires','tired','我因跑步而感到累，用tired。'],
 ['The long walk makes everyone feel tired. The walk is ___.','tired|tiring|tire|tires','tiring','步行讓人疲累，用tiring。']
].map(([stem,options,answer,explain],i)=>({id:'u30-authored-emotion-'+i,unit:'30',source:UNIT30_REVIEWED.sources.lesson.id,name:UNIT30_REVIEWED.sources.lesson.name,page:12,number:'補充'+(i+1),skill:'emotion',topic:'情緒形容詞基本用法',stem,options:options.split('|'),answer,explain,origin:'依講義規則新編練習，非原卷題',status:'reviewed'}));
for(let q of U30_EMOTION_PRACTICE){u30byId.set(q.id,q);EXAM_QUESTIONS.push(q)}
function grammarTeachingFocus(){let states=reviewStates(),order=['causative','sensory','emotion'];let skill=order.find(k=>(states.find(s=>s.skill===k)?.level||0)<2)||'emotion',state=states.find(s=>s.skill===skill);return {skill,level:state?.level||0,days:state?.days||0,name:{causative:'make／have／let＋受詞＋原形',sensory:'感官動詞＋受詞＋原形',emotion:'感到／令人：-ed與-ing'}[skill]}}
function focusedUnit30Pool(){let f=grammarTeachingFocus(),seen=new Set(allReportSessions().flatMap(a=>stat(a)[0].map(r=>questions(a)[r.q]?.[0]))),rows=[...UNIT30_REVIEWED.questions,...U30_EMOTION_PRACTICE].filter(q=>q.skill===f.skill&&!q.passage);if(f.skill==='sensory'&&f.level===0)rows=rows.filter(q=>!(/\b(shouting|looking|calling|crying|playing|moving|shaking|singing|riding|barking|eating|jumping)\b/i.test(q.answer)));return shuffled([...new Map(rows.map(q=>[q.stem,q])).values()]).sort((a,b)=>Number(seen.has(a.stem))-Number(seen.has(b.stem))).map(q=>({...q,skill:f.skill,unit30Skill:q.skill}))}
const focusedOldPool=newUnitPool;newUnitPool=function(){return latestWeeklyUnit().unit==='30'?focusedUnit30Pool():focusedOldPool()};
const focusedBasicGuide=examBasicGuide;examBasicGuide=function(q){let raw=u30byId.get(q?.[4]);if(!raw)return focusedBasicGuide(q);let kind=raw.skill;if(kind==='causative')return '基本用法：主動使役make／have／let＋人＋原形動詞。記法：讓誰做，後面用原形；此記法不套用help或ask。例：Mom lets me play.';if(kind==='sensory'&&grammarTeachingFocus().level===0)return '基本用法：先學感官動詞＋人＋原形動詞。記法：看見／聽見誰做什麼。例：I heard her sing. 這是常見主動句型；V-ing也可能合法，稍後再學，不把原形說成唯一正確形式。';if(kind==='emotion')return '基本用法：-ed表示感到，-ing表示令人。記法：先找誰感受、誰造成感受，不用人或物硬分。例：The game is exciting. I feel excited.';return focusedBasicGuide(q)};
// A generated question cannot be independent evidence if it actually had teaching exposure.
const focusedAnswerBase=answer;answer=function(i){let a=S.active,n=a?.rows.length;focusedAnswerBase(i);if(a&&a.rows.length>n){let row=a.rows.at(-1),event=reviewStore().events.find(e=>e.id===a.id+':'+row.q),family=event?.skill,displayed=S.exposure.some(e=>e.date===date()&&e.word==='grammar:'+family)||(S.examTeachingHistory||[]).some(e=>e.day===date()&&e.skill===family);if(event&&(row.teachingExposure||row.lookupExposure||row.help!=='none'||displayed)){if(displayed)row.teachingExposure=true;event.independent=false;event.exposure='已教學／提示／查字或同日教學頁可能曝光，不列獨立首答';save()}}};
const policyUnit30Review=unit30Review;unit30Review=function(){policyUnit30Review();for(let skill of ['causative','sensory','emotion'])if(!S.exposure.some(e=>e.date===date()&&e.word==='grammar:'+skill))S.exposure.push({word:'grammar:'+skill,date:date(),event:'Unit 30教學頁已顯示；是否實際閱讀未知，保守標示可能曝光'});save()};
const focusedStartTask=startTask;startTask=function(k){focusedStartTask(k);let a=S.active;if(k==='grammar'&&a?.task==='grammar'&&!a.teachingPolicy){a.teachingPolicy={version:1,scope:'website90',focus:grammarTeachingFocus(),note:'新建本期題組集中一個基本考點；舊回測25題另列；進行中原題保留'};save()}};
// New reading editions preserve the v50 canonical sources for saved in-progress rounds.
const READING_INTEGRATION_ITEMS={
 'Helen的新工作與口音':[
  ['Why can speaking English still be difficult for Helen at this company?','Most co-workers speak English, but their accents are different.|Nobody at the company speaks English.|Helen only writes letters and never talks.|The company does not allow people to speak.',0,'整合「多數人說英文」與「口音不同使她難理解」兩項資訊。'],
  ['Which plan best fits both Helen\'s problem and her hope for the future?','Listen patiently to different accents so communication can feel more comfortable.|Stop talking to all co-workers forever.|Ask everyone to leave the company.|Use only a computer instead of learning to listen.',0,'整合溝通困難、學習耐心理解口音，以及期望未來更自在。']
 ],
 '傳統燈泡與LED':[
  ['Which two differences favor LED in the table?','A longer lifespan and less energy use.|A lower purchase price and shorter lifespan.|More energy use and a higher total cost.|The same lifespan and energy use as traditional bulbs.',0,'整合表格的壽命與耗能兩欄。'],
  ['Why can the LED total cost be lower even though its purchase price is higher?','It lasts longer, so it does not need replacing as often.|Its purchase price is always lower.|It uses more energy every day.|It must be thrown away after one use.',0,'整合價格較高、壽命較長、更換次數較少的因果。']
 ],
 '科技如何改變生活':[
  ['Which pair best supports the idea that technology changes both communication and travel?','Smartphones connect people far away, and transport takes less travel time.|Smartphones grow meat, and airplanes take photographs.|Only lab meat is mentioned in the passage.|People no longer communicate or travel.',0,'整合手機遠距溝通與交通縮短旅行時間兩部分。'],
  ['Why does the passage discuss smartphones, transport and lab meat together?','They are different examples of science changing daily life.|They all describe the same phone app.|They show that science only changes food.|They prove that no more change is possible.',0,'整合三種生活領域與首尾生活持續改變的主旨；不引入課外常識。']
 ],
 'Leo and the Free Ticket':[
  ['Why was Leo excited at first, but Nina worried?','Leo saw free tickets to his favorite band, while Nina knew a real prize never asks for a bank card number.|Leo wanted to delete the message, while Nina wanted to click it.|Both of them had already given the number away.|Nina did not know anything about phones.',0,'整合Leo的興奮（免費票）與Nina從老師學到的詐騙特徵。'],
  ['Which plan best protects Leo according to the text?','Delete the message, block the number, and do not click the link.|Type the card number quickly before the offer ends.|Send the link to all classmates.|Wait for the next message.',0,'整合刪除訊息、封鎖號碼與不點連結三個保護動作。']
 ],
 'The Lantern Guide':[
  ['Which chain explains Mina and Ray’s business plan in the text?','Make a guide, get people to ride to the shops, and sell more bikes and tools.|Close the shop, sell the river, and stop riding.|Hide the shops, stop bikes, and sell cakes.|Give three lanterns to every shop for free.',0,'整合做指南、帶動騎車與販售單車用品的三步因果。'],
  ['How do secret visits and reports work together for the testers?','They see how a shop treats ordinary customers, and then write reports for the lantern rating.|They cook meals, and shop owners write the reports.|Owners pay for lanterns, and testers never visit.|They sell bikes while eating.',0,'整合不表明身分與寫報告決定燈籠數兩項工作。']
 ],
 'Ellie and the Drums':[
  ['How does the text connect Ellie’s own story with her message?','She learned music in a different way when hearing became hard, and she tells students a problem cannot stop a dream.|She gave up drums and told students to quit.|She heard everything clearly and never had a problem.|Her only message is to win a prize.',0,'整合聽力困難後改用震動學習，以及鼓勵學生的訊息。'],
  ['Which pair explains why people like her songs and her work?','Her songs are warm and full of hope, and she shares her skill with free lessons.|Her songs are very loud, and she sells tickets only.|Her songs are about cars, and she stopped teaching.|Her songs are sad, and she never plays at shows.',0,'整合歌曲溫暖有希望與免費教課兩項資訊。']
 ],
 'Night Talk on the Radio':[
  ['What links Sam’s boyhood dream with his later job?','He wanted to be a voice on the radio, and later he hosted a show with guests and listener calls.|He wanted to cook, and later he opened a shop.|He wanted to be a pilot and flew planes.|He never worked on the radio.',0,'整合少年志向與後來廣播節目的兩項活動。'],
  ['Which timeline fits Night Talk?','It began in 1998, ran for twenty years, and ended in 2018.|It began in 2018 and ended in 1998.|It lasted from 1990 to 1998.|It ended before Sam was born.',0,'整合開始年份、持續二十年與結束年份。']
 ]};
const policyReadingBases=EXAM_READINGS.filter(r=>r.dailyQ?.length===5&&READING_INTEGRATION_ITEMS[r.title]);
const policyReadingIds=new Set();
for(let base of policyReadingBases){let r=structuredClone(base);r.id=base.id+':teaching-v51';r.editionOf=base.id;let detail=base.dailyQ.slice(0,3);r.dailyQ=detail.map((q,i)=>({...q,id:r.id+':detail:'+i})).concat(READING_INTEGRATION_ITEMS[base.title].map(([q,o,a,ex],i)=>({id:r.id+':integration:'+i,q,o:o.split('|'),a,ex,tag:'CONTEXT_INTEGRATION',origin:'依原文新增資訊整合題，非原卷題'})));r.integratedQuestions=2;policyReadingIds.add(r.id);EXAM_READINGS.unshift(r)}
const policyStartReading=startReading;startReading=function(){let c=initCampaign();if(c.reading&&!c.reading.complete&&c.reading.phase!=='done')return policyStartReading();if(taskDone('read'))return policyStartReading();let d=missionDate(),seen=new Set(c.readings.map(r=>r.data.editionOf||r.data.id.replace(/^exam-daily:/,''))),today=new Set(c.readings.filter(r=>r.mission===d).map(r=>r.data.editionOf||r.data.id.replace(/^exam-daily:/,''))),priority=typeof previousReadingPriorities==='function'?previousReadingPriorities(d):()=>0,pool=EXAM_READINGS.filter(r=>policyReadingIds.has(r.id)&&!today.has(r.editionOf)).sort((a,b)=>Number(seen.has(a.editionOf))-Number(seen.has(b.editionOf))||(priority(b)-priority(a))||Number(b.editionOf.startsWith("u30-"))-Number(a.editionOf.startsWith("u30-"))),r=pool[0];if(!r){note('本任務日已使用可核對的閱讀題組；其他原卷可至教材頁選讀，不以舊文冒充新文。');return}c.reading={id:crypto.randomUUID(),date:date(),mission:d,data:schoolReadingData(r),pos:0,phase:'answer',rows:[],hints:[],repairs:[],complete:false,repeated:seen.has(r.editionOf),started:new Date().toISOString()};page('reading')};
const policyReadingData=schoolReadingData;schoolReadingData=function(r){let d=policyReadingData(r);if(r.editionOf)d.editionOf=r.editionOf;return d};
const policyDaily=dailyScreen;dailyScreen=function(){policyDaily();let f=grammarTeachingFocus();$('#app').insertAdjacentHTML('afterbegin','<section class="panel"><h2>本期文法：'+E(f.name)+'</h2><p>先學基本用法，再逐題練習；依無提示與跨天證據進階。網站維持文法40＋單字40＋兩篇閱讀10＝90題，對話練習另依40題規範。進行中題組保持原題。</p><p>新建每日閱讀每篇五題，含至少兩題資訊整合；題庫已讀完時明記複習。網站目前未測真實聽說，記NOT_TESTED。</p></section>')};
render();

