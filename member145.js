(()=>{
 const key='rhae.card145',portal='https://cya.tail7e60e7.ts.net'
 const match=location.hash.match(/^#card145=([a-f0-9]{64})&page=(home|start)$/)
 if(match){sessionStorage.setItem(key,match[1]);history.replaceState(null,'',location.pathname+location.search+'#'+match[2])}
 const panel=document.getElementById('account145')
 let timer,last=0
 async function refresh(){
  const login=document.querySelector('#nav .member'),token=sessionStorage.getItem(key),id=++last
  if(!login)return
  login.after(panel)
  if(!token)return
  try{
   const response=await fetch(portal+'/display145',{method:'POST',body:token,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error()
   const d=await response.json()
   if(id!==last)return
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
  }catch{panel.hidden=true;login.hidden=false}
 }
 window.addEventListener('pageshow',refresh)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
})()
