(()=>{
 const key='rhae.card145',portal='https://cya.tail7e60e7.ts.net'
 const match=location.hash.match(/^#card145=([a-f0-9]{64})&page=(home|start)$/)
 if(match){sessionStorage.setItem(key,match[1]);history.replaceState(null,'',location.pathname+location.search+'#'+match[2])}
 const panel=document.getElementById('account145')
 let timer,last=0,online=false
 async function refresh(){
  const login=document.querySelector('#nav .member'),token=sessionStorage.getItem(key),id=++last
  if(!login||!online)return
  login.after(panel)
  if(!token)return
  try{
   const response=await fetch(portal+'/display145',{method:'POST',body:token,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error()
   const d=await response.json()
   if(id!==last||!online)return
   if(!d.name||!d.seconds){sessionStorage.removeItem(key);panel.hidden=true;login.hidden=false;return}
   login.hidden=true;panel.hidden=false
   document.getElementById('who145').textContent='帳號：'+d.name
   const roles=document.getElementById('roles145'),label=document.getElementById('hero145'),change=document.getElementById('switch145')
   roles.replaceChildren()
   for(const c of d.characters)roles.add(new Option(c.name+'　'+c.level+' 等',c.slot))
   const roleKey='rhae.role145.'+d.name
   if(d.characters.some(c=>c.slot===localStorage.getItem(roleKey)))roles.value=localStorage.getItem(roleKey)
   function show(){label.textContent='角色：'+(roles.selectedOptions[0]?.text||'尚未建立角色');roles.hidden=true;change.hidden=roles.length<2}
   change.onclick=()=>{roles.hidden=!roles.hidden;if(!roles.hidden)roles.focus()}
   roles.onchange=()=>{localStorage.setItem(roleKey,roles.value);show()}
   show();clearTimeout(timer);timer=setTimeout(refresh,Math.min(d.seconds*1000+1000,60000))
  }catch{if(id!==last)return;panel.hidden=true;login.hidden=false}
 }

 const status=document.getElementById('realm154')
 let busy=false,next
 function display(ok,checking=false,unknown=false){
  const login=document.querySelector('#nav .member')
  if(login)login.disabled=!ok
  status.classList.toggle('live',ok&&!unknown)
  const text=unknown?'暫時無法確認連線　｜　可直接嘗試註冊或登入，稍後自動重試':checking?'正在確認伺服器狀態…':ok?'伺服器開放中　｜　可註冊、登入':'伺服器維護中　｜　註冊與登入暫停，下載及冒險指南照常開放'
  if(status.textContent!==text)status.textContent=text
  for(const a of document.querySelectorAll('a[data-closed154],a[href^="'+portal+'/member.html"]')){
   if(ok){
    if(a.hasAttribute('data-closed154'))a.href=a.getAttribute('data-closed154')
    a.removeAttribute('data-closed154');a.removeAttribute('aria-disabled')
   }else{
    if(a.hasAttribute('href'))a.setAttribute('data-closed154',a.href)
    a.removeAttribute('href');a.setAttribute('aria-disabled','true')
   }
  }
  if(!ok){
   last++;clearTimeout(timer);panel.hidden=true
   if(login)login.hidden=false
   const dialog=document.getElementById('login')
   if(dialog.open)dialog.close()
  }
  const changed=online!==ok
  online=ok
  if(changed&&ok)refresh()
 }
 async function check(){
  if(busy||document.hidden)return
  busy=true;clearTimeout(next)
  const abort=new AbortController(),limit=setTimeout(()=>abort.abort(),10000)
  let ok=null
  try{
   const r=await fetch(portal+'/status154',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:abort.signal})
   if(r.ok){const data=await r.json();if(typeof data.online==="boolean")ok=data.online}
  }catch{}finally{clearTimeout(limit);busy=false;display(ok!==false,false,ok===null);next=setTimeout(check,ok===null?6000:20000)}
 }
 document.addEventListener('DOMContentLoaded',()=>{display(true,true);check()})
 window.addEventListener('online',check)
 window.addEventListener('offline',()=>display(true,false,true))
 window.addEventListener('pageshow',e=>{if(e.persisted)check()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){check();refresh()}})
})()
