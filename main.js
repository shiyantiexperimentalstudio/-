(function web(){
const $=k=>document.getElementById(k),A=(key,title,cls='')=>`<a class="${cls}" href="#${key}">${title}</a>`,link=(k,t)=>A(k,t,'gold'),tabs=a=>`<div class="tabs">${a.join('')}</div>`,pic=(k,t)=>`<a href="guide-${k}.jpg?v=145" target="_blank"><img loading="lazy" class="guide" src="guide-${k}.jpg?v=145" alt="${t}"></a>`,title=(a,b)=>`<small>${a}</small><h1>${b}</h1>`,p=t=>`<p>${t}</p>`,tbl=a=>`<div class="scroll"><table>${a.map((r,i)=>`<tr>${r.map(v=>i?`<td>${v}</td>`:`<th>${v}</th>`).join('')}</tr>`).join('')}</table></div>`,menu={
'最新消息':{latest:'本版更新',news:'消息索引',archive:'入門指南'},
'商城與衣櫥':{shop:'商品目錄',fashion:'時裝圖鑑',halo:'武器與盾牌',season:'三季穿搭',bridal:'婚禮禮服',furniture:'家具價目表',stronghold:'公會城堡',war:'戰爭規則'},
'遊戲介紹':{intro:'世界觀',start:'新手教學','02':'操作方式',faq:'常見問題'},
'職業殿堂':{jobs:'一轉職業',jobs2:'二轉職業','03':'成長與戰鬥',gear:'武器與防具'},
'世界探索':{world:'六國地圖','05':'怪物圖鑑',dungeon:'副本與團本','06':'主線與官階'},
'冒險指南':{systems:'所有功能','07':'裝備精煉','08':'商人與倉庫','09':'商城與泡點','10':'採集與釣魚',craft:'製作配方','11':'寵物與騎乘','12':'社交與家園','13':'公會經營'},
'星泉書庫':{story:'第七響全篇',field:'野外證詞',album:'遊戲圖集',items:'道具圖鑑'}}
const labels=Object.assign({},...Object.values(menu))
for(let [k,v] of Object.entries(menu))$('nav').insertAdjacentHTML('beforeend',`<section><button aria-expanded="false">${k}</button><div>${Object.entries(v).map(x=>A(...x)).join('')}</div></section>`)
$('nav').insertAdjacentHTML('beforeend','<button class="member" onclick="document.getElementById(\'login\').showModal()">會員登入</button>')
function shut(){document.querySelectorAll('nav section').forEach(n=>{n.classList.remove('on');n.firstChild.setAttribute('aria-expanded','false')})}
document.querySelectorAll('nav section').forEach(n=>{n.firstChild.onclick=()=>{let open=!n.classList.contains('on');shut();if(open){n.classList.add('on');n.firstChild.setAttribute('aria-expanded','true')}};n.onmouseleave=shut;n.onmouseenter=()=>{if(!n.classList.contains('on'))shut()}})
document.addEventListener('click',e=>{if(!e.target.closest('nav section>button'))shut()});document.onkeydown=e=>{if(e.key=='Escape')shut()}
const audio=new Audio();audio.loop=true;audio.volume=.35
$('songs').innerHTML=['星泉城',...D.regions].map((t,i)=>`<option value="${i?'realm'+(i-1)*2:'Spring'}.ogg">${t}</option>`).join('')
audio.src=$('songs').value
audio.onplay=()=>$('music').textContent='Ⅱ 暫停';audio.onpause=()=>$('music').textContent='♫ 播放'
$('music').onclick=()=>audio.paused?audio.play():audio.pause()
$('songs').onchange=()=>{audio.src=$('songs').value;audio.play()}
let idx=0
window.slide=(inc,fixed)=>{idx=fixed??((idx+inc+3)%3);$('art').src=['title.png','guide-mentor.jpg?v=145','guide-world.jpg?v=145'][idx];$('art').style.filter=idx?'brightness(.72)':'';$('caption').textContent=['','六條道路\n十九種選擇','從星泉到日輪\n沿著第七響前行'][idx];$('cta').href='#'+['start','jobs','world'][idx];$('cta').textContent=['新手指南','探索職業','六國地圖'][idx]+'　→';document.querySelectorAll('.pip').forEach((n,i)=>n.classList.toggle('now',i===idx))}
const headlines=[['更新','二十款時裝與九色光暈','latest'],['衣櫥','三季穿搭與婚禮禮服','season'],['公會','公會城堡與據點建設','stronghold'],['戰場','據點戰與領地戰規則','war'],['生活','小屋與公會家具價目表','furniture'],['指南','新手出發與轉職','archive']]
const news=(limit=headlines.length)=>headlines.slice(0,limit).map(([a,b,k])=>A(k,`<span>${a}</span>${b}`,'notice')).join('')
const jobs=D.names.slice(1).map((t,j)=>[j+1,0,t,'一轉',D.skills[j]]),all=jobs.concat(D.classes)
function portrait([j,b,n],sex){return `<img loading="lazy" src="c${j}_${b}_${sex}.png?v=168" alt="${n}・${sex?'女':'男'}">`}
function gallery(rows){return `<div class="gallery">${rows.map(([j,b,n],i)=>A('job-'+j+'-'+b,portrait([j,b,n],i%2)+`<small>${b?'二轉 · '+D.names[j]:'一轉 · Lv.10'}</small>${n}`,'portrait')).join('')}</div>`}
function job(j,b){
 let a=all.find(r=>r[0]==j&&r[1]==b);if(!a)return gallery(jobs)
 let w=D.gear.filter(x=>x[0]==j&&x[1]==(b?D.classes.indexOf(a)+1:0)&&x[4]==(b?50:10)&&x[8]=='武器商人').map(x=>x[3]).join('、')||'徒手，雙手握拳'
 return title(b?'二轉  /  Lv.50　'+D.names[j]+' → '+a[2]:'一轉  /  Lv.10',a[2])+tabs(all.filter(x=>x[0]==j).map(x=>A('job-'+j+'-'+x[1],(x[1]?'二轉 ':'一轉 ')+x[2],a===x?'sel':'')))+`<div class="duo">${portrait(a,0)+portrait(a,1)}</div>`+p((b?a[3]+'　｜　':'')+w)+tbl(b?[['技能','類型','Lv.1','Lv.20'],...a[4].map(([n,k,l,u])=>[n,k,...[l,u].map(t=>t.split('\n').slice(1).join('\n'))])]:[['技能','上限','MP／冷卻','效果'],...a[4].map(x=>[...x.slice(0,3),x[3]+(D.effects[x[0]]?' '+D.effects[x[0]]:'')])])+tabs([A('jobs','一轉總覽'),A('jobs2','二轉總覽'),A('gear','查看裝備')])
}
function doc(k){return D.sections[k].map(([a,b])=>a=='t'?tbl(b):a=='h'?`<h2>${b}</h2>`:p(b)).join('')}
const pictures={'03':'hero','06':'track','09':'mall'}
const steps=[['hud','建立角色，找到新手教官','登入遊戲後，選空位創造角色。按住右鍵旋轉預覽，用滾輪拉近，再確認外觀。進入遊戲後，與頭上有驚嘆號的新手教官對話，接取「練習一下」。'],['bag','按 I，穿上第一套裝備','教官送的裝備在背包裡。右鍵穿戴，在角色欄右鍵可卸下。滑鼠停在物品上比較數值，拖到窗外前先確認是否要丟棄。'],['skill','按 K，分配技能點','選職業技能，先將冒險者技能點用完。把主動技能拖到快捷欄，Tab 切換目標。先從露珠蛙練習，戰鬥後按 F 拾取。'],['track','按 L，跟著問號走','看「進行中」與右側追蹤。主線依序對話，不必每站重接。每小時三張重複委託要分別找 NPC 接，達標後找藍色問號領獎。'],['mentor','Lv.10 首次轉職','到星泉城中央水池旁找轉職導師。選擇職業後，檢查背包裡的新裝備。若無法轉職，先確認冒險者技能點是否用盡。'],['world','Lv.50 前往翠灣港','M 打開大地圖，按右鍵看世界地圖。經月環、銀樺林台、曜砂城往翠灣港找進階職業導師。首次抵達城鎮後再使用傳送師。']]
function teach(){return title('FIRST STEPS','冒險的第一天')+tabs([A('02','完整操作表'),A('jobs','一轉職業'),A('faq','常見問題')])+steps.map(([id,a,b],i)=>`<h2>0${i+1}　${a}</h2>`+p(b)+pic(id,a)).join('')}
const details=a=>a.map(([t,s])=>`<details><summary>${t}</summary>${p(s)}</details>`).join('')
function read(i){let [n,...ps]=D.chap[i]||D.chap[0];return '<div class="reader">'+title('星泉書庫　/　第七響',n)+tabs([A('story','章節目錄'),i?A('read-'+(i-1),'← 上一章'):'',i<19?A('read-'+(i+1),'下一章 →'):''])+ps.map(p).join('')+tabs([A('story','返回目錄'),i<19?A('read-'+(i+1),'繼續閱讀 →'):A('dungeon','查閱副本紀行')])+'</div>'}
const filter=()=>'<label>查詢　<input id="query" type="search" placeholder="輸入名稱或等級"></label><div id="results"></div>'
function find(k){
 const q=$('query').value.trim().toLowerCase(),match=r=>r.join(' ').toLowerCase().includes(q)
 if(k=='gear'){
 let rows=D.gear.filter(x=>!$('profession').value||x[1]==$('profession').value&&x[1]||x[1]==0&&-x[0]==$('profession').value).filter(match)
 $('results').innerHTML=p('共 '+rows.length+' 筆　｜　防具：物防／魔防／HP／MP　·　武器：攻擊區間')+tbl([['等級','職業','名稱','性別','能力','買／售'],...rows.map(([j,b,id,n,l,buy,sell,s,v])=>[l,b?D.classes[b-1][2]:D.names[j],n,id%100<48?(id%100%8>=4?'女':'男'):'通用',v=='武器商人'?(id%100==62?'副手盾':s.slice(0,2).join('–')):s.join('/'),buy+'／'+sell])]);return}
 $('results').innerHTML=Object.entries(D.items).filter(([i,n])=>match([i,n[0]])).map(([i,[n,b,s]])=>`<div class="item">${icon(i)}<div><b>${n}</b><br>編號 ${i}　·　${s?'基準賣價 '+s+' 金幣':'不可出售'}</div></div>`).join('')||'沒有符合的物品'
}
function icon(i){return D.icons.includes(+i)?`<img loading="lazy" src="i${i}.png" alt="">`:''}
const price163=[["橡木書櫃", "65 點", "65 點"], ["旅行收納箱", "6,000 金幣", "6,000 公會金幣"], ["藏書矮櫃", "45 點", "45 點"], ["晨曦雙人床", "90 點", "—"], ["海風沙發", "85 點", "85 點"], ["亞麻餐桌", "70 點", "70 點"], ["橡木衣櫃", "65 點", "65 點"], ["金鶴屏風", "95 點", "95 點"], ["石砌壁爐", "100 點", "100 點"], ["圓桌", "22,000 金幣", "22,000 公會金幣"], ["茶几", "35 點", "35 點"], ["軟墊椅", "6,000 金幣", "6,000 公會金幣"], ["長凳", "8,000 金幣", "—"], ["衣帽架", "35 點", "35 點"], ["庭園綠植", "45 點", "45 點"], ["藍瓷茶具", "30 點", "30 點"], ["精裝書", "1,200 金幣", "—"], ["燭台", "25 點", "25 點"], ["花瓶", "30 點", "30 點"], ["盆栽", "20 點", "20 點"], ["小熊玩偶", "55 點", "55 點"], ["檯燈", "35 點", "35 點"], ["星泉城畫作", "80 點", "80 點"], ["孔雀藍掛毯", "90 點", "90 點"], ["壁燈", "40 點", "40 點"], ["拱窗", "75 點", "—"], ["吊燈", "100 點", "100 點"], ["編織地毯", "60 點", "60 點"], ["圓毯", "50 點", "50 點"]]
const image163=(id,caption)=>`<figure><a href="spring163-${id}.png" target="_blank" rel="noopener"><img src="spring163-${id}.png" alt="${caption}" loading="lazy"></a><figcaption>${caption}</figcaption></figure>`
const links163=()=>tabs(Object.entries(menu['商城與衣櫥']).map(([key,name])=>A(key,name)))
const wrap163=html=>'<div class="spring163">'+html+'</div>'
const repair163=()=>'<h2>修理師的工作</h2>'+p('施放「緊急修補」時，修理師單膝跪地，頭頂的齒輪會旋轉，黃色讀條從左向右填滿。按 Esc 可中斷，本次不會完成修理。')+image163('repair','上排為男修理師，下排為女修理師。由左至右可見修補進度。')+p('城牆與城門修理包：在背包右鍵選取，金框代表已選中。下表為基礎成功率 40% 加上修理包後的數值。')+tbl([['修理包','價格','總成功率','讀條'],['不使用','—','40%','20 秒'],['+10%','80 點','50%','19.6 秒'],['+25%','160 點','65%','19.2 秒'],['+40%','250 點','80%','18.8 秒']])
const fort163=()=>image163('plaza','公會庭院 · 雙層噴泉與城堡正門')+p('進入據點後，你會站在城牆內的噴泉旁。這裡是安全區，公會副本與遠征另有場地。沿廣場中軸走向主堡，踩上青色箭頭進入大廳。')+'<div class="pair163">'+image163('gate','正門傳送點')+image163('hall','無柱大廳 · 入口附近找家具商人薇拉')+'</div><h2>一套外觀，三處同步</h2>'+p('商城 → 公會 → 據點戰。兩款外觀各 300 點，城堡、城牆與城門一併換裝。外觀不影響防禦，城堡等級跟隨公會等級。')+'<div class="pair163">'+image163('blue','蒼穹尖塔 · 藍頂與高塔')+image163('red','赤銅重垣 · 赤頂與密集堡樓')+'</div>'
const rules163=()=>'<h2>據點戰｜摧毀對方主堡</h2>'+p('下戰帖的 A 公會從北端出發，受邀的 B 公會在南端迎戰。戰場四面環山，邊長 1,200 公尺。城門、城牆、主堡分開判定，不能攻擊己方建築。')+tbl([['戰場','角色攻擊','建築防禦','地形'],['沙漠','+40%','−20%','開闊少掩體'],['森林','−40%','+20%','密林阻路'],['平原','−20%','−20%','淺水道、零星樹石']])+p('據點戰不限時間，以主堡被摧毀判定勝負。敗方城堡維修七天，維修期間不能進入據點或使用公會倉庫。')+'<h2>領地戰｜爭奪城鎮稅權</h2>'+p('雙方從同一座城鎮的兩端出發。首輪 15 分鐘，將全體成員的擊殺數相加。總數相同就加賽 5 分鐘；若仍平手，由個人擊殺第一名所屬的公會獲勝。')+p('例如：甲隊兩人各拿 5 次擊殺，乙隊兩人分別拿 0 次與 9 次。甲隊以 10 比 9 獲勝，不必加賽。')+p('領主公會可在 1%～15% 間調整稅率，稅金按週結算。商品原價若為 1,000 金幣，稅率 5% 時買價為 1,050，稅率 15% 時則為 1,150。')+repair163()
const wedding164=()=>'<h2>星泉婚禮套裝 · 隨本次改版開放</h2>'+p('商城 → 時裝 → 套裝，200 點。男性穿星泉燕尾服，女性穿星泉婚紗。這是外觀道具，不包含婚戒和結婚證。')+image163('dress','燕尾服與婚紗｜正面與背面')
const style163=()=>p('由上而下依序是夏、秋、冬。點圖可放大比較正面、側面和背面。三套各 100 點，不含帽子。')+image163('mens','男角實穿 · 海風假日、楓街漫步、初雪街頭')+image163('look','女角實穿 · 珊瑚花季、秋季格紋、雪絨戀歌')+p('夏季以薄荷色短袖搭配深藍短褲；秋季換上酒紅短外套與格紋裙；冬季則以霧藍窄袖短外套、深色裙裝和長靴拉高腰線。')+p('開啟時裝衣櫥，在「套裝」分類右鍵套用。金框表示使用中，再按一次右鍵即可取消。')
const furniture163=()=>p('商城 → 家具，先選「小屋家具」或「公會家具」。小屋家具購買後找屋內的柚木擺放；公會點數家具由會長或副會長使用個人點數購買，確認公會名稱後再下單，同款限一件。')+p('基本款向家具商人購買。小屋用個人金幣，城堡用公會金幣。表中的「—」代表該分類沒有此商品。')+tbl([['家具','個人小屋','公會城堡'],...price163,['公會書櫃','—','100 公會金幣']])+'<h2>小屋擺設操作</h2>'+p('Enter 選取或確認，WASD 移動，逗號、句點旋轉。藍色可以放置，紅色請移開。重新移動或調色不會再扣一次家具費用。')
function render(){
 const [k='home',a,b]=(location.hash.slice(1)||'home').split('-'),home=k=='home'
 $('hero').hidden=!home
 let out=''
 if(home)out=`<div class="cols"><div><small>WHAT’S NEW</small><h2>最新消息</h2>${news(3)+A('news','全部消息 →')}</div><div class="promo"><img src="c2_3_1.png?v=168" alt="雷法"><small>THE SEVENTH CHIME</small><h2>泉鐘只該<br>響六次。</h2>${A('read-0','閱讀《第七響》 →')}</div></div><h2>選擇你的第一個職業</h2>`+gallery(jobs)+link('jobs2','查看二轉分支 →')
 else if(k==='archive')out=title('UPDATE','七泉塔｜冒險指南更新')+'<h2>選擇你的職業</h2><p>男女角色採用相同身高與體型。從冒險者出發，10 級先選擇一轉職業，50 級再到翠灣港尋找進階職業導師。職業圖鑑可以並排查看男女裝備與各分支技能。</p>'+tabs([A('jobs2','二轉圖鑑'),A('shop','商城商品'),A('06','任務追蹤')])+'<h2>第一次出發</h2><p>先在官網註冊，安裝啟動器並完成更新，按「開始遊戲」後再輸入帳號密碼。進入星泉城後，向新手教官領取裝備，打開背包穿戴，再去找露珠蛙。</p>'+'<h2>找隊友一起出發</h2><p>按 Y 開啟好友與組隊，按 M 查看地圖。挑戰一般副本可組成五人隊伍；第七泉塔則由五支隊伍共同挑戰四層塔樓、七位守關者。</p>'+link('dungeon','查看副本指南')
 else if(k=='news'||k=='patch')out=title('NEWS',labels[k])+news()+pic(k=='news'?'mall':'mentor','更新內容')
 else if(k=='start')out=teach()
 else if(k=='jobs'||k=='jobs2')out=title('CLASS GUIDE',k=='jobs'?'一轉 · 六種職業':'二轉 · 十九條分支')+tabs([A('jobs','一轉 Lv.10',k=='jobs'?'sel':''),A('jobs2','二轉 Lv.50',k=='jobs2'?'sel':''),A('gear','裝備圖鑑')])+(k=='jobs'?p(steps[4][2])+gallery(jobs)+pic('mentor','轉職導師'):jobs.map(x=>`<h2>${x[2]}</h2>`+gallery(D.classes.filter(y=>x[0]==y[0]))).join(''))
 else if(k=='job')out=job(+a,+b)
 else if(k=='story')out=title('CHRONICLES　/　全二十章','第七響')+p('雨停了，南門的賣傘人卻不見了。你借了一把傘，拿一個虛構的名字作抵押。那個名字，為什麼會出現在盜賊團的死亡名冊上？')+D.chap.map(([n],i)=>A('read-'+i,n,'notice')).join('')
 else if(k=='read')out=read(+a)
 else if(k=='intro')out=title('RHAEVORYN','第七聲鐘響之後')+p('你在一座被燒盡的森林裡，看見一群冒險者迎戰第七泉塔的代筆者。當他的拳頭落下，你在練習場醒來，身邊只有一位滿腹牢騷的教官。')+p('從星泉城出發，在各地收集五位證人的口供，追查野獸耳後的黑砂。除了冒險，你還可以靠釣魚、採集和製作維生，佈置小屋，或加入公會。')+tabs([A('read-0','從序章開始'),A('start','新手教學'),A('06','看主線順序')])+D.plot.map((t,i)=>`<details><summary>${D.maps[i]}</summary>${p(t.replaceAll('|',''))}</details>`).join('')
 else if(k=='world')out=title('ATLAS','從星泉城到黎明天門')+p('練習場 → 星泉城 → 霜嶺河谷 → 月環森境。往蕨影高地可進苔光石窟，往銀樺林台則可到曜砂城。')+pic('world','世界地圖')+D.regions.map((n,i)=>`<h2>${n}</h2><b>${D.maps.slice(8+5*i,13+5*i).join(' → ')}</b>`+p(D.arc[i].replaceAll('|',''))).join('')+link('field','讀取野外證詞')
 else if(k=='field')out=title('FIELD NOTES','二十八份野外證詞')+details(D.details.filter(([n])=>n.includes('／')).map(([n,t])=>{let i=D.maps.findIndex(s=>n.startsWith(s));return [n,t+' '+(D.fields[i]||'')+' '+(D.mobs[i]||[]).map(([mob,l])=>mob+' Lv.'+l).join('、')]}))
 else if(k=='dungeon'||k==='finder')out=title('DUNGEONS　/　內含劇情','五座洞窟與第七泉塔')+p('六國各保管一把閘鑰。第三、第五把藏在聖城的戰史和霜冠的冰下，不從首領身上拾取。')+details(D.details.filter(([n])=>!n.includes('／')))+link('05','查詢等級與首領')
 else if(k=='shop')out=D.goods.map(([cat,id,price,[text,female]])=>`<div class="item">${icon(id)}<div><small>${cat}</small><br><b>${text.split('\n')[0]}</b>${text==female?'':'　／　'+female.split(' · ')[1].split('　')[0]}${p(text.split('\n').slice(1).join('\n'))}</div></div>`).join('')
 else if(k=='gear'||k=='items')out=title('CATALOGUE',k=='gear'?'職業武器與防具':'道具圖鑑')+(k=='gear'?'<select id="profession" aria-label="職業"><option value="">所有職業</option>'+all.map((r,i)=>`<option value="${i<6?-r[0]:i-5}">${i<6?'一轉':'二轉'} · ${r[2]}</option>`).join('')+'</select> ':tabs([A('gear','職業裝備'),A('10','採集材料與魚種'),A('shop','商城商品')]))+filter()
 else if(k=='album')out=title('GALLERY','遊戲圖集')+'<details><summary>泉鏡圖錄 · 怪物原畫</summary><img width=100% src=page0.png><img width=100% src=page1.png></details>'+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:22px;margin-top:24px">'+[["z10_1", "翠灣港 · 港口街景"], ["b8_1", "風帆海崖 · 迎戰潮礁紅螯"], ["z14_1", "煙松坡 · 沿岸小徑"], ["b14_2", "煙松坡 · 近戰竹熊"], ["z18_1", "琉光湖畔 · 草原遠行"], ["b18_2", "夜霧濕地 · 沼澤飛魘"], ["z23_1", "蒼松冰原 · 霜息翼龍"], ["b28_2", "霧凇長湖 · 霜雪湖岸"], ["z31_1", "霧凇長湖 · 湖衛獸人"], ["b34_1", "琥珀綠洲 · 骸骨兵"], ["z35_1", "日輪皇城 · 入城大道"], ["b37_1", "黎明天門 · 挑戰獸人禁衛"]].map(([id,name])=>`<a href="journey171/${id}.jpg?v=172" target="_blank" rel="noopener"><img loading="lazy" style="display:block;width:100%;height:auto;aspect-ratio:16/9;margin-bottom:8px" alt="${name}" src="journey171/${id}.jpg?v=172">${name}</a>`).join('')+'</div>'
 else if(k=='faq')out=title('FAQ','常見問題')+details([['一轉按鈕為何是灰色？','需要等級 10，並先分配所有冒險者技能點。'],['如何重新分配點數？','商城 → 道具。兩種重置卷各 250 點，右鍵確認後使用。'],['為什麼不能傳送？','要先造訪目的城鎮，並有足夠旅費。'],['怎麼離開卡住的地方？','按 ESC，選擇卡點（脫困）。'],['為何不能釣魚？','裝備釣竿並帶上魚餌，站在岸邊，星泉城水池不開放。'],['下一章怎麼接？','主線交卷後自動追蹤，按 L 查看下一站和等級門檻。']])
 else if(k=='systems')out=title('GUIDE','所有功能')+Object.entries(menu).slice(1).map(([n,list])=>`<h2>${n}</h2>`+tabs(Object.entries(list).map(x=>A(...x)))).join('')+doc('02')

 else if(k=='craft')out='<h2>配方等級與製作經驗</h2><p>學會該生活技能後，材料足夠就能製作。低於配方等級或超過該階段上限仍可取得成品，但不給經驗。符合範圍每次 +50，滿 100 級不再增加。以清單每列 EXP 為準。</p>'+doc('附錄 B')
 else if(k==='02'||k==='05')out=doc(k)
 else if(k==='07')out=wrap163(image163('refine','武器商人｜選擇武器後，先看安定值、成功率和所需材料。'))+doc(k)
 else if(k==='08')out=wrap163(image163('vendor','藥水商人｜左側選擇商品，右側查看自己的背包。'))+doc(k)
 else if(k==='10')out=wrap163(image163('life','按 K → 生活技能 → 製造系，查看釣魚等級和經驗。'))+doc(k)
 else if(k==='11')out=wrap163(image163('pets','白馬與哈士奇｜騎上坐騎，陪伴寵物仍可跟隨。'))+doc(k)
 else if(pictures[k])out=pic(pictures[k],labels[k])+doc(k)
 else out=teach()
 const newGuide='<h2>七泉塔｜旅行準備</h2><p>背包初始 30 格、個人倉庫 20 格、衣櫥各分類 10 格。每張擴充卷增加 10 格，上限 200 格。衣櫥只需一張就能同時擴充套裝、武器、披風與其他四欄。</p><p>在衣櫥右鍵套用外觀，再按一次即可取消。想改變髮型或臉型，請在背包使用對應變更卷。向泡點商人兌換的哈士奇和黑貓是陪伴寵物，不能使用升級卷。</p>'
 if(k==='09')out=newGuide+out+links163()
 if(k==='dungeon'||k==='finder')out=out+'<section id="queue153"><h2>J 鍵排本與入口</h2>'+`<article><h2>第一次，沿山路走進去</h2><p>達到等級後，親自穿過山洞或踏入第七泉塔，抵達內部入口才會開通。每個角色、每座副本分開記錄，探索外圍地圖不算。</p><h2>再訪，按 J 找隊友</h2><p>未組隊時在戶外按 J，選「副本」或「團本」，再選坦克、治療或輸出。每隊需要一位坦克、一位治療和三位輸出。一般副本滿五人，第七泉塔集齊五隊共二十五人後，所有人會收到傳送邀請。</p><p>請在 30 秒內確認。全員同意才會傳送至內部入口，有人拒絕、離線或逾時則取消配對。此功能需伺服器與遊戲更新後使用。</p><h2>入口實景｜五座山洞與四層泉塔</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:24px"><figure style="margin:0"><img style="display:block;width:100%;border-radius:8px" loading="lazy" src="gate151-4.jpg" alt="蕨影高地的苔光石窟入口"><figcaption>Lv.15　苔光石窟 · 蕨影高地　5 人</figcaption></figure><figure style="margin:0"><img style="display:block;width:100%;border-radius:8px" loading="lazy" src="gate151-12.jpg" alt="巨木岬的潮根沉穴入口"><figcaption>Lv.40　潮根沉穴 · 巨木岬　5 人</figcaption></figure><figure style="margin:0"><img style="display:block;width:100%;border-radius:8px" loading="lazy" src="gate151-17.jpg" alt="燧石峽的熔鐵礦坑入口"><figcaption>Lv.52　熔鐵礦坑 · 燧石峽　5 人</figcaption></figure><figure style="margin:0"><img style="display:block;width:100%;border-radius:8px" loading="lazy" src="gate151-27.jpg" alt="幽影裂谷的無燈深窟入口"><figcaption>Lv.76　無燈深窟 · 幽影裂谷　5 人</figcaption></figure><figure style="margin:0"><img style="display:block;width:100%;border-radius:8px" loading="lazy" src="gate151-36.jpg" alt="流金階地的葬日王陵入口"><figcaption>Lv.96　葬日王陵 · 流金階地　5 人</figcaption></figure><figure style="margin:0"><img style="display:block;width:100%;border-radius:8px" loading="lazy" src="gate151-37.jpg" alt="黎明天門的第七泉塔入口"><figcaption>Lv.100　第七泉塔 · 黎明天門　25 人</figcaption></figure></div></article>`+'</section>'
 if(k==='shop')out=title('SHOP','商城商品一覽')+links163()+'<h2>商城道具｜改名卷 · 300 點</h2><p>背包右鍵使用，輸入 2～16 字的中文、英文字母或數字。確認成功後消耗一張，角色等級與裝備保留。</p>'+out
 if(k==='latest')out=title('UPDATE','二十款時裝與九色光暈')+p('二十款時裝各有男女剪裁。雙晶幻武與幻盾可以各自選色，也能同時啟用。')+tabs([A('fashion','查看男女實穿'),A('halo','比較九種光色'),A('shop','商品目錄')])
 const pages={stronghold:fort163,war:rules163,season:style163,bridal:wedding164,furniture:()=>image163('house','小屋家具實品')+furniture163()}
 if(Object.hasOwn(pages,k))out=title('RHAEVORYN',labels[k])+links163()+wrap163(pages[k]())
 if(k==='13')out=doc('13')+tabs([A('stronghold','公會城堡'),A('war','戰爭規則')])
 if(k==='12')out=wrap163(image163('trade','玩家交易｜左邊是自己，右邊是對方，各有 20 格。')+p('右鍵點選玩家提出交易。按 I 開啟背包，把物品拖入左側，核對雙方物品和金幣後再確認。任一方更改內容，雙方都要重新確認。')+p('按 Y 切換好友與組隊。好友列可密語、查看地點、傳送或移除好友。右鍵點隊員血條可設定王冠、奶瓶或盾牌標記。隊員離開或被移出時，全隊都會收到通知。'))+doc('12')
 if(k==='06')out=p('按 L → 可接取任務。未達等級的任務不顯示。跑商從 30 級開始，公會委託與公會跑商分別從 10 級、50 級開始。')+out
 if(k==='fashion'||k==='halo'){
 const series=["星港領航","紅茶獵人","青瓷雨","月桂樂章","黑莓夜巡","珊瑚潛旅","橙花日記","霓虹快遞","薄荷冰室","晚霞祭典","霜羽華爾滋","焦糖書店","午夜車站","雪莓滑雪","銀河占星","墨竹劍客","沙海尋寶","玫瑰紙牌","蒸汽時計","白夜薔薇"], tones=["紅", "橙", "黃", "綠", "冰藍", "深藍", "紫", "粉", "白"]
 const frame=(i,n,src,label)=>`<span role="img" aria-label="${label}" style="display:block;flex:1;aspect-ratio:340/400;background:url(${src}166.webp) ${100*(i%n)/(n-1)}% ${100*Math.floor(i/n)/(n===8?4:2)}% / ${100*n}% auto no-repeat"></span>`
 out=title('COLLECTION',labels[k])+links163()+(k==='fashion'?`<section><h2>二十款時裝，四十種剪裁</h2>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:15px">${series.map((v,i)=>`<article style="border-radius:10px;overflow:hidden;background:#304956;text-align:center"><div style="display:flex">${frame(i*2,8,'runway',v+' 男款')}${frame(i*2+1,8,'runway',v+' 女款')}</div><div style="color:#ffe3aa;padding:8px">${v}</div></article>`).join('')}</div>
 </section>`:`<section><h2>雙晶幻武與雙晶幻盾｜九色光暈</h2><p>在「時裝衣櫥 → 武器」分別為武器和盾牌選色。兩者可同時啟用，選「原色」即可恢復原本外觀。光暈不受精煉等級影響。</p>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${tones.map((v,i)=>`<div style="text-align:center;background:#304956;color:white;border-radius:8px;overflow:hidden;padding-bottom:8px"><div style="display:flex">${frame(i,3,'halo',v+'光暈')}</div>${v}</div>`).join('')}</div></section>`)
 }
 $('body').innerHTML=out;document.querySelectorAll('#body .tabs a').forEach(el=>{if(el.hash==='#'+k)el.setAttribute('aria-current','page')})
 if($('query')){$('query').oninput=()=>find(k);if($('profession'))$('profession').onchange=()=>find(k);find(k)}
 document.title='雷沃林｜'+(labels[k]||'第七響');scrollTo(0,0);shut()
}
window.onhashchange=render;render()
})()
