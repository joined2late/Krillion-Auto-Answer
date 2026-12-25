(()=>{
const host=document.createElement('div')
host.style.cssText='all:initial;position:fixed;z-index:2147483647;right:12px;bottom:12px'
document.documentElement.append(host)
const ui=host.attachShadow({mode:'open'})
ui.innerHTML=`
<style>
*{box-sizing:border-box}
[hidden]{display:none!important}
section{font:14px/1.4 "Segoe UI",system-ui,sans-serif;color:#edf6ff;background:#0b1930;width:min(330px,96vw);max-height:96vh;overflow:auto;border:1px solid #477494;border-radius:15px;box-shadow:0 14px 45px #01071799;color-scheme:dark;scrollbar-width:thin}
header,footer,aside,nav,article,.row{display:flex;align-items:center;gap:8px}
header{padding:11px 13px;background:#102645;position:sticky;top:0;z-index:2;cursor:grab;touch-action:none;user-select:none}
header:active{cursor:grabbing}
b{flex:1;font-size:15px;letter-spacing:-.3px}
i{width:8px;height:8px;background:#8da6c4;border-radius:50%}
.running i{background:#64f5c0;box-shadow:0 0 9px #64f5c0}
main{padding:14px}
button,select{cursor:pointer;border:1px solid #335478;border-radius:8px;background:#183355;color:inherit;padding:8px 10px;font:600 13px "Segoe UI",sans-serif;min-height:34px}
button:hover:enabled,select:hover:enabled{filter:brightness(1.2)}
button:disabled{opacity:.55;cursor:default}
#go{background:#60e5ff;color:#051a2c;border:none;min-width:65px}
.running #go{background:#ffafa3}
#fold{width:30px;padding:0;font-size:19px;background:transparent;border:0}
.row label{flex:1;min-width:0;font-size:12px;font-weight:600;color:#bdd1e9}
.row label:last-child{flex:0 0 81px}
select{display:block;width:100%;margin-top:5px;padding:7px 4px;color:white;background:#102643}
aside{justify-content:space-between;margin:12px 0;cursor:pointer}
aside label{width:100%;cursor:pointer;display:flex;align-items:center;justify-content:space-between;font-weight:600}
input{appearance:none;width:38px;height:22px;background:#425978;border-radius:20px;margin:0;cursor:pointer}
input:before{content:"";display:block;border-radius:50%;background:#fff;width:16px;height:16px;margin:3px}
input:checked{background:#128c76}
input:checked:before{transform:translateX(16px)}
small{display:block;color:#a9c2df;font:12px/1.45 "Segoe UI",sans-serif}
article{justify-content:space-between}
#stats{color:#71efca;font-size:12px}
output{font-size:21px;font-weight:650;overflow-wrap:anywhere;display:block;margin:5px 0}
div.answer{background:#061123;border:1px solid #263f61;border-radius:10px;padding:11px}
p{margin:0;color:#bcd2ef;font-size:13px;overflow-wrap:anywhere;max-height:76px;overflow:auto}
nav{margin:10px 0 12px}
#next,#more{flex:1;padding:8px 3px}
#next{background:#60e5ff;color:#06162d}
footer{justify-content:space-between;border-top:1px solid #274468;padding-top:8px}
#settings,#reset,summary{color:#7fe9ff;background:none;border:0;padding:4px 0;font-size:13px;cursor:pointer}
details{flex:1}
details[open]{line-height:1.7}
details[open]+button{align-self:start}
</style>
<section>
<header title="Drag to move or double-click to minimise"><i></i><b>Krillion Auto Answer</b>
<button id="go">Start</button><button id="fold" title="Minimise or expand (Alt + M)" aria-label="Minimise or expand">&#8722;</button></header>
<main>
<div class="row"><label>Game mode<select id="mode"><option value="party">Puffer Party</option><option value="dive">Daily / Unlimited Dive</option></select></label>
<label>Batch size<select id="batch" title="Answers per request"></select></label></div>
<aside><label><span>Auto answer<small id="hint">Review before submitting</small></span><input type="checkbox" role="switch" aria-label="Auto answer"></label></aside>
<div class="answer">
<article><small>Current suggestion</small><span id="stats">0 ready</span></article>
<output>—</output>
<p role="status">Choose a mode and press Start when the prompt appears.</p>
</div>
<nav><button id="next" disabled>Next answer</button><button id="more" disabled>Prepare more</button><button id="copy" disabled>Copy</button></nav>
<footer><details><summary>Shortcuts</summary><small>Alt + N · Next answer<br>Alt + Q · Stop<br>Alt + M · Minimise<br>Alt + R · Use selected prompt</small><button id="reset">Reset position</button></details><button id="settings">API settings</button></footer>
</main></section>`
const $=s=>ui.querySelector(s),go=$('#go'),auto=$('input'),say=t=>$('p').textContent=t
const bar=$('header'),panel=$('section'),fold=$('#fold'),copy=$('#copy')
const batch=$('#batch'),more=$('#more'),sizes={party:12,dive:3}
for(let i=1;i<=30;i++)batch.add(new Option(String(i),String(i),i===12,i===12))
auto.addEventListener('change',()=>{
 $('#hint').textContent=auto.checked?'Submits on your turn':'Review before submitting'
})
batch.onchange=()=>{sizes[mode.value]=Number(batch.value);save()}
let pos=null,drag=null,changed=false,copyTimer
function place(){
 const {width,height}=panel.getBoundingClientRect()
 const x=Math.max(0,innerWidth-width),y=Math.max(0,innerHeight-height)
 host.style.left=(pos?pos.x*x:Math.max(0,x-12))+'px'
 host.style.top=(pos?pos.y*y:Math.max(0,y-12))+'px'
 host.style.right=host.style.bottom='auto'
}
function save(){
 changed=true
 chrome.storage.local.set({deepPickLayout:{sizes,pos,compact:$('main').hidden,mode:$('select').value}}).catch(()=>{})
}
function compact(on){
 $('main').hidden=on
 fold.textContent=on?'+':'−'
 fold.setAttribute('aria-expanded',String(!on))
 place()
}
fold.onclick=()=>{compact(!$('main').hidden);save()}
bar.ondblclick=e=>{if(!e.target.closest('button'))fold.click()}
$('#reset').onclick=()=>{pos=null;place();save()}
$('select').onchange=()=>{batch.value=sizes[mode.value];save()}
bar.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('button'))return
 const rect=panel.getBoundingClientRect()
 drag={id:e.pointerId,x:e.clientX-rect.left,y:e.clientY-rect.top}
 bar.setPointerCapture(e.pointerId)
}
bar.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const ratio=(v,max)=>Math.max(0,Math.min(1,v/Math.max(1,max)))
 pos={x:ratio(e.clientX-drag.x,innerWidth-panel.offsetWidth),y:ratio(e.clientY-drag.y,innerHeight-panel.offsetHeight)}
 place()
}
bar.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;save()}}
new ResizeObserver(place).observe(panel)
window.addEventListener('resize',place)
chrome.storage.local.get('deepPickLayout').then(({deepPickLayout:l})=>{
 if(!l||changed||drag||go.disabled||$('select').disabled)return
 pos=l.pos
 $('select').value=l.mode==='dive'?'dive':'party'
 for(const k of Object.keys(sizes)){
  const n=l.sizes?.[k]
  if(Number.isInteger(n)&&n>=1&&n<=30)sizes[k]=n
 }
 batch.value=sizes[mode.value]
 compact(!!l.compact)
}).catch(()=>{})
document.addEventListener('keydown',e=>{
 if(e.isTrusted&&e.altKey&&e.code==='KeyM'&&!e.repeat){e.preventDefault();fold.click()}
})
copy.onclick=async e=>{
 if(!e.isTrusted||!round?.last)return
 try{await navigator.clipboard.writeText(round.last);copy.textContent='Copied'}
 catch{copy.textContent='Blocked'}
 clearTimeout(copyTimer)
 copyTimer=setTimeout(()=>copy.textContent='Copy',1400)
}
function updatePanel(){
 const stats=(round?.queue.length||0)+' ready'+(round&&!party?' / Q'+total+'/7':'')
 more.disabled=!round||!!round.loading
 const label=round?.loading?(round.retrying?'Retrying...':'Preparing...'):round?.blocked?'Retry batch':'Prepare more'
 if(more.textContent!==label)more.textContent=label
 if($('#stats').textContent!==stats)$('#stats').textContent=stats
 const answer=round?.last||'\u2014'
 if($('output').textContent!==answer)$('output').textContent=answer
 copy.disabled=!round?.last
 $('#next').disabled=!round||!!round.sending
}
$('#settings').onclick=e=>e.isTrusted&&chrome.runtime.sendMessage({type:'settings'})
const clean=t=>t.replace(/\s+/g,' ').trim()
const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight
function field(){
 const a=[...document.querySelectorAll('input:not([type]),input[type=text],textarea')].filter(e=>visible(e)&&!e.disabled&&!e.readOnly&&!/search|email|username|nickname|chat|code|password|message|invite|join|player|lobby|display name|your name/i.test([e.placeholder,e.name,e.id,e.getAttribute('aria-label')].join(' ')))
 return a.length===1?a[0]:null
}
function question(){
 const nodes=document.querySelectorAll('h1,h2,h3,h4,p,div,span,strong,label,[class*="prompt"],[class*="question"]')
 let best='',score=-Infinity
 for(const n of nodes){
 if(n.closest("nav,aside,[role=alert],[class*=chat i],[class*=history i],[class*=leaderboard i]")||n.children.length>6||n.textContent.length>300)continue
 const t=clean(n.textContent)
 if(t.length<3||t.length>240||!visible(n))continue
 const marked=/prompt|question|category/i.test(n.id+' '+n.className)
 const starts=/^(name|give|list|identify|tell us|what|which|where|who|pick|something|a[n]? |finish|complete|think of|type a)\b/i.test(t)
 if(!(party&&/^H[1-4]$/.test(n.tagName)&&!/puffer|krillion|lobby|turn|party|round|game over|settings|waiting|players/i.test(t))&&!starts&&!(marked&&t.length>=3&&!/^(category|prompt|question|round)( \d+)?[:.]?$/i.test(t))&&!t.endsWith('?'))continue
 if(/^(your turn|join (?:a |by )?|create (?:a )?room|room code|how to play|question \d+$|what is krillion|name$)|\b(sign in|settings|privacy|subscribe)\b/i.test(t))continue
 const s=Number(starts)*60+Number(marked)*32+parseFloat(getComputedStyle(n).fontSize)-t.length*.04
 if(s>score){score=s;best=t}
 }
 return best
}

const mode=$('select'),key=s=>clean(s).toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]/gu,'')
let active=false,party=false,round=null,epoch=0,manual=null,total=0
function stop(msg='Stopped'){
 ++epoch;active=false;round=null;manual=null;mode.disabled=false;go.textContent='Start';panel.classList.remove('running');updatePanel();say(msg)
}
go.onclick=async e=>{
 if(!e.isTrusted)return
 if(mode.disabled)return stop()
 const id=++epoch
 party=mode.value==='party';mode.disabled=true;go.textContent='Stop';panel.classList.add('running');total=0;save()
 try{
 const status=await chrome.runtime.sendMessage({type:'ready'})
 if(id!==epoch)return
 if(!status?.ready)return stop(status?.error||'Reload the extension and page.')
 active=true;say(status.provider+' ready - Waiting for a prompt');tick()
 }catch{stop('Reload the extension and page.')}
}
function add(r,a){
 const k=key(a)
 if(k&&!r.used.has(k)&&!r.queue.some(x=>key(x)===k)){r.queue.push(a);r.added++}
}
chrome.runtime.onMessage.addListener(m=>{
 if(m.type==='pick'&&round&&round.token===m.token){add(round,m.a);tick()}
})
more.onclick=e=>{
 if(!e.isTrusted||!active||!round||round.loading)return
 if(getPrompt()!==round.q)return tick()
 load(round,true)
}
async function load(r,extra=false){
 if(r.loading||(!extra&&(r.blocked||r.batches>=6)))return
 r.loading=true;r.blocked=false
 if(!extra)r.batches++
 r.added=0
 updatePanel()
 const size=Number(batch.value)
 if(!r.queue.length)say('Preparing answers - '+r.q)
 try{
  for(let attempt=0;attempt<2;attempt++){
   const token=r.token=crypto.randomUUID()
   const count=attempt?Math.min(5,size):size
   const res=await chrome.runtime.sendMessage({type:'answer',count,party,q:r.q,token,exclude:[...r.used.values(),...r.queue]})
   if(round!==r)return
   for(const a of res?.answers||[])add(r,a)
   r.token=null
   if(r.added){
    if(res?.error)say('Kept '+r.added+' answers. Use Prepare more to top up.')
    else if(r.retrying)say('Recovered. '+r.added+' received.')
    return
   }
   if(!attempt&&res?.retryable){
    r.retrying=true
    updatePanel()
    say('Connection delayed. Retrying once...')
    await new Promise(resolve=>setTimeout(resolve,600))
    if(!active||round!==r)return
    if(document.hidden||getPrompt()!==r.q){
     r.blocked=true
     say('Retry paused. Check the prompt and press Retry batch.')
     return
    }
    continue
   }
   r.blocked=true
   say((res?.error||'No new answers.')+' Press Retry batch.')
  }
 }catch{
  r.blocked=true
  if(round===r)say('Extension disconnected. Reload the page.')
 }finally{
  r.token=null;r.loading=false;r.retrying=false
  if(round===r)updatePanel()
 }
}
function getPrompt(){
 const q=question()
 if(manual&&q&&manual.base!==q)manual=null
 return manual?.text||q
}
function remember(r,a){if(key(a))r.used.set(key(a),a)}
function used(r){
 for(const n of document.querySelectorAll('[data-answer],[class*="used" i] li,[class*="used" i] span,[class*="history" i] [class*="answer" i],[class*="chip" i],[class*="answer" i] li,[class*="accepted" i], [id*="used" i] li')){
 if(!visible(n)||n.closest('form, [class*="chat" i]'))continue
 const t=clean(n.dataset.answer||n.textContent)
 if(t&&t.length<=70&&!/^(used|answers|already|wrong|invalid)/i.test(t))remember(r,t)
 }
 r.queue=r.queue.filter(a=>!r.used.has(key(a)))
}
const rejected=/\b(wrong|incorrect|invalid|already (been )?(used|said|taken|played|given|guessed|submitted)|duplicate|try (again|another)|not (a |an )?(valid|accepted|recognised|recognized|on (our|the) list|in (our|the) (list|database))|doesn.t (count|fit)|not quite|nope)\b/i
let feedbackVersion=0
new MutationObserver(list=>{if(round?.error&&list.some(m=>round.error.contains(m.target)))feedbackVersion++}).observe(document.body,{childList:true,characterData:true,subtree:true})
function feedback(){
 return [...document.querySelectorAll('[role=alert],[role=status],[aria-live],div,p,span,small,strong')].find(n=>n.children.length<=1&&n.textContent.length<110&&rejected.test(n.textContent)&&visible(n))
}
function retry(r,force=false){
 if(!r||r.sending)return
 if(force){r.blocked=false;r.attempts=0;if(r.batches>=6)r.batches=0}
 if(!force&&r.attempts>=4){say('Four attempts - press Next to continue');return}
 r.retry=r.last||r.retry;r.last='';r.waiting=false;r.error=null
 tick()
}
$('#next').onclick=e=>{if(e.isTrusted)retry(round,true)}
document.addEventListener('keydown',e=>{
 if(!e.isTrusted||!e.altKey||!active)return
 if(e.code==='KeyQ')stop()
 if(e.code==='KeyN'){e.preventDefault();retry(round,true)}
 if(e.code==='KeyR'){
 const text=clean(String(getSelection()))
 if(text.length>=3&&text.length<=240){e.preventDefault();manual={text,base:question()};round=null;tick()}
 }
})
function myTurn(input){
 return input&&(!party||!/(?:not your turn|waiting for (?:another|other|your turn)|(?:'s|’s) turn\b|spectating|you.re out|game over)/i.test(document.body.innerText.replace(/it['’]s your turn/ig,'')))
}
function submit(input){
 const buttons=[...(input.form||document).querySelectorAll('button,[role=button],input[type=submit]')].filter(b=>visible(b)&&!b.disabled&&/^(submit( answer)?|enter|guess|lock in|send|answer|go|check|pass the puffer|→|➜)$/i.test(clean(b.innerText||b.value||b.getAttribute('aria-label')||'')))
 if(buttons.length===1)buttons[0].click()
 else if(input.form&&input.form.querySelector('button[type=submit],input[type=submit]'))input.form.requestSubmit()
 else input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,cancelable:true}))
}
auto.onchange=e=>{
 const r=round,input=field()
 if(!e.isTrusted||!auto.checked||!active||!r?.last||r.submitted||r.sending||document.hidden)return
 if(myTurn(input)&&input.value===r.last&&getPrompt()===r.q){
  r.submitted=true;r.sent=performance.now();submit(input);say('Submission attempted.')
 }
}
function tick(){
 if(!active||document.hidden)return
 const q=getPrompt(),input=field(),now=performance.now()
 if(!q||(!party&&!input))return
 if(party&&!input&&!manual&&/join by code|create (a )?room|waiting for players|game over/i.test(document.body.innerText))return
 if(!round||round.q!==q){
 if(!party&&total>=7)return stop('Dive complete - Start for another dive')
 if(!party)total++
 round={q,used:new Map(),queue:[],batches:0,attempts:0,last:'',retry:'',since:now}
 }
 const r=round
 if(r.sending)return
 if(party){const before=r.used.size;used(r);if(r.used.size>before)r.consumed=true}
 const turn=myTurn(input)
 if(r.waiting){
 const err=feedback()
 if(!err)r.error=null
 if(turn&&err&&(err!==r.error||err.textContent!==r.errText||feedbackVersion!==r.version)&&now-r.sent>80){
 r.error=err;r.errText=err.textContent
 return retry(r)
 }
 if(party&&!turn){r.away??=now}
 if(party&&turn&&r.away!=null){
 if(now-r.away>=230&&!input.value){r.waiting=false;r.attempts=0;r.last='';r.retry=''}
 r.away=null
 }
 }
 if(!r.loading&&!r.blocked&&r.batches<6&&(!r.queue.length&&!r.waiting||party&&r.queue.length<=Math.min(2,Math.floor(Number(batch.value)/3))&&r.batches>0&&r.consumed)){
 r.consumed=false;r.started=r.used.size;load(r)
 }
 if(!r.queue.length&&!r.loading&&r.batches>=6&&!r.waiting)say('Batch limit reached - press Next for more')
 if(!turn||r.waiting||!r.queue.length){
 if(!turn&&r.queue.length&&!r.waiting)say(r.queue.length+' options ready - waiting for your turn')
 return
 }
 if(input.value&&input.value!==r.retry)return
 const a=r.queue.shift()
 remember(r,a);r.consumed=true
 if(input.maxLength>=0&&a.length>input.maxLength)return
 r.submitted=false;r.sending=true;r.last=a;r.retry='';r.attempts++;r.waiting=true;r.away=null
 r.error=feedback();r.version=feedbackVersion;r.errText=r.error?.textContent;r.sent=now
 const send=auto.checked
 input.focus()
 Object.getOwnPropertyDescriptor(input instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value').set.call(input,a)
 input.dispatchEvent(new InputEvent('input',{bubbles:true,data:a,inputType:'insertText'}))
 say('Filled in the game. Review before submitting.')
 requestAnimationFrame(()=>{
 r.sending=false
 if(round!==r||document.hidden||!send||!auto.checked||field()!==input||!myTurn(input)||input.value!==a||getPrompt()!==q)return
 r.submitted=true;submit(input);say('Submission attempted.')
 })
}
setInterval(()=>{tick();if(active)updatePanel()},100)
})()
