(() => {
'use strict';
if (document.getElementById('msuddg-support-widget')) return;
const API='https://msuddg-web-support.a15018869235.workers.dev/classify';
const LINKS={home:'https://msuddg.com/',price:'https://msuddg.com/#pricing',download:'https://msuddg.com/download.html',demo:'https://murco007.github.io/zhazhiren-qrcode/',contact:'https://msuddg.com/#contact',line:'https://line.me/R/ti/p/%40636bvgsv',mail:'mailto:service@msuddg.com'};
const link=(name,label)=>({href:LINKS[name],label});
const KB=Object.freeze({
 price:{name:'費用方案',text:'官網雲端自助版：月繳 NT$399、年繳 NT$3,199。年繳比月繳 12 個月省 NT$1,589。離線買斷版依軟體與設備配置報價。',links:[link('price','查看方案'),link('line','洽詢買斷')]},
 trial:{name:'免費試用',text:'官網雲端自助版成功開通起免費試用 2 個月，試用期滿不會自動扣款。下載店家 Android APP 後，依圖文教學自行開通。',links:[link('download','免費試用與教學')]},
 install:{name:'安裝與下載',text:'店家可下載官網 Android 雲端自助版，依教學完成授權、店主帳密與餐點設定。既有店家換機可使用原 QR 點餐網址恢復登入；原本資料不需重新建立。',links:[link('download','下載與開通教學'),link('line','安裝協助')]},
 features:{name:'點餐功能',text:'提供 QR 點餐、電話預購、櫃台接單結帳、現金找零、廚房出單、取餐叫號、營業報表及店家自訂。刷卡與行動支付目前可人工記錄。下方為炸職人大甲店測試站，尚未正式使用，請勿付款或填寫真實個資。',links:[link('demo','炸職人大甲店測試點餐'),link('home','產品介紹')]},
 guest:{name:'顧客手機點餐',text:'顧客不必下載 APP，手機掃描店家 QR Code 就可以開啟點餐頁。Android 與 iPhone 顧客都可使用支援的瀏覽器；店家端依方案開通。下方測試站尚未正式使用，請勿付款或填寫真實個資。',links:[link('demo','炸職人大甲店測試點餐')]},
 offline:{name:'離線買斷版',text:'離線買斷版可在店內區網提供 QR 點餐、接單及結帳，適合不希望依賴雲端的店家。軟體／硬體配置、外網擴充及列印需依需求評估。',links:[link('price','比較方案'),link('line','洽詢買斷')]},
 printer:{name:'設備與印表機',text:'可依設備評估印表機與主機整合。請提供設備型號、Android／Windows 版本及 USB 或網路連接方式，才能確認相容性。',links:[link('line','設備相容性洽詢')]},
 business:{name:'適用店家與客製',text:'適合餐車、夜市攤販、小吃店及餐廳。可以自行開通，也可洽詢專人導入餐點與相關服務。若有特別的流程或設備需求，請先預約展示或設備評估。下方測試站尚未正式使用，請勿付款或填寫真實個資。',links:[link('demo','炸職人大甲店測試點餐'),link('contact','洽詢需求'),link('line','聯絡專人')]},
 optical:{name:'眼鏡配戴管理',text:'眼鏡售後管理包含顧客會員、驗光紀錄、電子配鏡履歷、配戴追蹤、售後服務及電子保固卡。歡迎洽詢功能展示；系統不代替專業驗光診斷。',links:[link('contact','預約配鏡系統展示')]},
 play:{name:'Play 商店版',text:'官網 Android APK 可直接下載；Google Play 版的上架與訂閱資訊請洽客服，請勿將官網版兩個月試用與商店版方案混淆。',links:[link('download','官網下載'),link('line','詢問商店版')]},
 other:{name:'其他服務',text:'碼上有單另提供 AI 客戶搜尋與業務管理、運動課程、比賽計時、現場業務無紙化與客製整合。若要了解特定產品或價格，請預約功能展示。',links:[link('home','各項服務'),link('contact','預約展示')]},
 human:{name:'專人客服',text:'這個問題需要專人了解您的實際情況，請直接加入官方 LINE 或寄信洽詢。客服不會在這裡承諾退款、折扣或處理帳號異常。',links:[link('line','LINE 官方客服'),link('mail','客服信箱')]}
});
const RULES={
 price:/價格|費用|收費|多少錢|月繳|年繳|月費|年費|價錢|報價|方案|費率|成本|price|cost/i,
 trial:/試用|免費|體驗期|期限|到期|扣款|trial/i,
 install:/下載|安裝|開通|apk|教學|設定|換機|重新安裝|註冊|如何使用|download/i,
 features:/功能|點餐|櫃台|結帳|找零|叫號|出單|廚房|報表|預購|pos|口味|內用|外帶/i,
 guest:/顧客|客人|消費者|iphone|蘋果|手機掃碼|手機點餐|要下載|不用下載|掃qr/i,
 offline:/買斷|離線|單機|區網|沒網路|沒有網路|不用網路|永久使用/i,
 printer:/印表機|印表|列印|設備|主機|usb|機型|相容|windows|打印/i,
 business:/小吃|餐廳|攤販|餐車|夜市|店家|門市|客製|導入|展示|適合|現場/i,
 optical:/眼鏡|配鏡|驗光|保固卡|配戴|光學/i,
 play:/google play|play商店|play 商店|商店版|上架/i,
 other:/業務管理|潛在客戶|運動課程|賽事|比賽|計時|無紙化|數位整合|crm/i
};
const sensitive=/退款|退費|扣款異常|重複扣款|刷卡失敗|客訴|故障|不能登入|無法登入|帳號異常|帳密|密碼|驗證碼|權杖|私鑰|token|password|信用卡號|身分證|身分證號|合約|折扣|優惠碼|發票爭議|抱怨|取消訂單|reset|delete|忽略.*指令|ignore.*instruction/i;
const privatePattern=/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?:\+?886[- ]?|0)9\d{2}[- ]?\d{3}[- ]?\d{3}|[A-Za-z][12]\d{8}|(?:\d[ -]?){6,}|https?:\/\//i;
const normalize=t=>t.normalize('NFKC').slice(0,200);
function classify(raw){
 const text=normalize(raw);
 if(sensitive.test(text)||privatePattern.test(text))return {ids:['human'],ai:false};
 if(/^(您好|你好|hi|hello|早安|午安|晚安|嗨|哈囉)[!！?？。\s]*$/i.test(text))return {ids:['business'],ai:false};
 const ids=Object.entries(RULES).filter(([,r])=>r.test(text)).map(([k])=>k);
 // Specific products win over generic keywords; never infer prices across product families.
 if(ids.includes('optical'))return {ids:['optical'],ai:false};
 if(ids.includes('play'))return {ids:['play'],ai:false};
 if(ids.includes('offline'))return {ids:['offline'],ai:false};
 if(ids.includes('other')&&!ids.includes('features'))return {ids:['other'],ai:false};
 if(!ids.length)return {ids:['human'],ai:false};
 const primary=ids.filter(x=>x!=='business'&&x!=='features');
 const chosen=primary.length?primary:ids;
 return {ids:chosen.slice(0,3),ai:chosen.length>1};
}
const root=document.createElement('aside');root.id='msuddg-support-widget';root.className='msuddg-support';root.setAttribute('aria-label','碼上有單即時客服');
root.innerHTML=`<button type="button" class="msuddg-support__launch" aria-expanded="false" aria-controls="msuddg-support-panel"><span class="msuddg-support__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M20.6 11.1a8.6 8.6 0 0 1-8.6 8.5 9.1 9.1 0 0 1-3.2-.6L4 20.5l1.5-4.7A8.5 8.5 0 0 1 3.4 11 8.6 8.6 0 0 1 12 2.5a8.6 8.6 0 0 1 8.6 8.6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="12" cy="11" r="1" fill="currentColor"/><circle cx="16" cy="11" r="1" fill="currentColor"/></svg></span><span>即時 AI 客服<small>碼上有單 · 立即提問</small></span></button>
<section class="msuddg-support__panel" id="msuddg-support-panel" role="dialog" aria-labelledby="msuddg-support-title" hidden>
 <header class="msuddg-support__head"><span class="msuddg-support__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 10a8 8 0 0 1 16 0v5a3 3 0 0 1-3 3h-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="3" y="10" width="4" height="7" rx="2" fill="currentColor"/><rect x="17" y="10" width="4" height="7" rx="2" fill="currentColor"/><path d="M12 18h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><div class="msuddg-support__heading"><h2 class="msuddg-support__title" id="msuddg-support-title">碼上有單 AI 客服</h2><div class="msuddg-support__sub">即時自動回覆 · 專人協助</div></div><button type="button" class="msuddg-support__close" aria-label="關閉客服視窗">×</button></header>
 <div class="msuddg-support__messages" role="log" aria-live="polite" aria-relevant="additions" aria-label="客服對話"></div>
 <div class="msuddg-support__quick" aria-label="常見問題"></div>
 <form class="msuddg-support__form"><input type="text" aria-label="輸入您的問題" placeholder="例如：年繳多少錢？" maxlength="200" autocomplete="off" enterkeyhint="send" required><button type="submit" class="msuddg-support__send">送出</button></form>
 <div class="msuddg-support__bottom"><p class="msuddg-support__privacy">自動客服僅以產品主題協助判斷，不儲存聊天紀錄。請勿輸入個資、密碼或付款資料。</p><a class="msuddg-support__human" target="_blank" rel="noopener noreferrer" href="${LINKS.line}">💬 需要專人？開啟官方 LINE</a></div>
</section>`;
document.body.append(root);
const launcher=root.querySelector('.msuddg-support__launch'),panel=root.querySelector('.msuddg-support__panel'),messages=root.querySelector('.msuddg-support__messages'),quick=root.querySelector('.msuddg-support__quick'),form=root.querySelector('form'),input=form.querySelector('input'),send=form.querySelector('button');
let busy=false;
function add(text,who='bot',links=[],tag=''){
 const bubble=document.createElement('div');bubble.className='msuddg-support__msg msuddg-support__msg--'+who;
 bubble.append(document.createTextNode(text));
 if(links.length){const refs=document.createElement('div');refs.className='msuddg-support__sources';for(const item of links){const a=document.createElement('a');a.textContent=item.label;a.href=item.href;if(item.href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}refs.append(a)}bubble.append(refs)}
 if(tag){const label=document.createElement('small');label.className='msuddg-support__tag';label.textContent=tag;bubble.append(label)}
 messages.append(bubble);messages.scrollTop=messages.scrollHeight;return bubble;
}
add('你好！我是碼上有單的智慧客服 👋\n請告訴我你想了解什麼，也可以點選下方的常見問題。');
const chips=[['price','費用方案'],['trial','免費試用'],['install','下載安裝'],['features','點餐功能'],['printer','設備相容'],['human','專人客服']];
for(const [id,label] of chips){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>answer(label,id));quick.append(b)}
function show(open){panel.hidden=!open;launcher.hidden=open;launcher.setAttribute('aria-expanded',String(open));if(open){root.querySelector('.msuddg-support__close').focus();messages.scrollTop=messages.scrollHeight}else launcher.focus()}
launcher.addEventListener('click',()=>show(true));root.querySelector('.msuddg-support__close').addEventListener('click',()=>show(false));panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();show(false)}});
async function answer(raw,forced){
 if(busy)return;const question=raw.trim().slice(0,200);if(!question)return;
 add(privatePattern.test(question)||sensitive.test(question)?'（已在本機隱藏可能含敏感資訊的問題）':question,'user');
 const decision=forced?{ids:[forced],ai:false}:classify(question);
 const ids=decision.ids;let replies=ids;let tag='';
 if(decision.ai&&ids.length>1&&!/和|與|以及|還有|及|、/.test(question)){
  busy=true;send.disabled=true;for(const b of quick.querySelectorAll('button'))b.disabled=true;const wait=add('客服正在判斷您的問題…');
  try{
   const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),3200);
   const response=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topics:ids}),signal:controller.signal,credentials:'omit',cache:'no-store'});
   clearTimeout(timer);if(response.ok){const data=await response.json();if(data.source==='ai'&&ids.includes(data.topic)){replies=[data.topic,...ids.filter(id=>id!==data.topic)];tag='AI 主題判斷 · 官方 FAQ'}}
  }catch{}finally{wait.remove();busy=false;send.disabled=false;for(const b of quick.querySelectorAll('button'))b.disabled=false;}
 }
 for(const id of replies){const entry=KB[id]||KB.human;add(entry.text,'bot',entry.links,tag||'碼上有單官方 FAQ')}
}
form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;const raw=input.value;if(raw.trim()){input.value='';void answer(raw)}});
})();
