'use strict';
// 家長一次性補發：金幣 +1800、寶石 +1800（2026-12-03 家長決定）。
// 只發一次：以補發編號記在既有的 S.walletRecoveries，已有同編號就不再發。
// 存檔格式未通過驗證（saving 為 false）時不動餘額，避免覆寫原存檔。
(function(){
 const GIFT_ID='parent-gift-20261203-1800',COINS=1800,GEMS=1800;
 // 存檔驗證要等所有腳本載入完才會通過，所以等「存檔就緒」事件後再發，不在載入途中發。
 function grant(){
  try{
   if(!saving||loadValidationFailed||!valid(S))return;
   S.walletRecoveries=S.walletRecoveries||[];
   if(S.walletRecoveries.some(r=>r&&r.id===GIFT_ID))return;
   const c=initCampaign(),before={coins:c.coins,gems:S.gems};
   c.coins+=COINS;S.gems+=GEMS;
   S.walletRecoveries.push({id:GIFT_ID,time:new Date().toISOString(),source:'parent-gift',before,after:{coins:c.coins,gems:S.gems}});
   save();render();walletDisplay();
   note('家長補發：金幣 +'+COINS+'、寶石 +'+GEMS+'。');
  }catch(e){/* 補發失敗不影響原存檔。 */}
 }
 window.addEventListener('tingzhen-storage-ready',grant,{once:true});
})();
