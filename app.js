const $=s=>document.querySelector(s), icon=(d,n=20)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const calendar='M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5'
$('#logo').innerHTML=icon(calendar,24)
function theme(){ $('#theme').innerHTML=icon(document.body.className?'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1':'M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z') }
$('#theme').onclick=()=>{document.body.classList.toggle('dark');theme()};theme()
const tiles=[
['#eae5ff','#7056c8','M3 18h3l4-13h11M13 11l6 8m0-8-6 8'],
['#dff1ff','#277aba','M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15'],
['#daf4e7','#248362','M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'],
['#ffe7d8','#c46534','M12 2l9 4v5q0 7-9 11-9-4-9-11V6ZM8 12l3 3 5-6'],
['#e4eaff','#4c62bc','M9 2h6v6H9ZM2 16h6v6H2ZM16 16h6v6h-6ZM12 8v4m-7 4v-4h14v4']]
const pad=n=>String(n).padStart(2,'0'),day=t=>Math.floor((t+28800000)/86400000)
const data=exams.map(([d,t,name,c,teacher,room,id],i)=>{
const start=Date.parse('2027-01-'+pad(d)+'T'+t+':00+08:00'),[bg,color,path]=tiles[i]
return {start,end:start+7200000,name,c,teacher,room,id,date:'1月'+d+'日 周'+'日一二三四五六'[new Date(start).getUTCDay()],time:t+'–'+(t==='09:30'?'11:30':'15:00'),tile:'<i style="--tile:'+bg+';--color:'+color+'">'+icon(path,23)+'</i>'}})
let pinned=null,view=0,filter=0,key='',selected
const tabs=[...document.querySelectorAll('#tabs button')]
tabs.forEach((b,i)=>b.onclick=()=>{filter=i;tick()})
function tick(now=Date.now()){
if(pinned&&pinned.end<=now)pinned=null;const e=pinned||data.find(x=>x.end>now),live=e&&now>=e.start
let s=e?Math.ceil(((live?e.end:e.start)-now)/1000):0
$('#timer').innerHTML=e?[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map((n,i)=>'<div><b>'+pad(n)+'</b><em>'+'天时分秒'[i]+'</em></div>').join(''):''
const finished=data.filter(x=>x.end<=now).length;const k=[view,finished,data.findIndex(x=>x.start<=now&&now<x.end),!!pinned,filter,day(now),e?.id,live].join();if(k===key)return;key=k
$('#auto').hidden=!pinned
$('#count').textContent='已考 '+finished+' / '+data.length+' 门'
$('#bars').innerHTML=data.map((_,i)=>'<div class="'+(i<finished?'filled':'')+'"></div>').join('')
$('#double').hidden=now>=data[3].end
if(view===2)renderCalendar()
$('#today').textContent=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'long',day:'numeric',weekday:'short'}).format(now)
$('#label').innerHTML=icon('M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',17)+(e?live?'正在考试 · 距离结束':pinned?'指定课程倒计时':'距离下一场考试':'本学期考试已结束')
$('#course').textContent=e?.name||'全部考完啦！'
$('#info').innerHTML=e?icon(calendar,16)+e.date+'　'+e.time+'　'+e.room:'共 '+data.length+' 门课程'
tabs.forEach((b,i)=>{b.className=i===filter?'active':'';b.setAttribute('aria-pressed',i===filter)})
const list=$('article');list.replaceChildren()
data.forEach(x=>{
const over=now>=x.end,n=day(x.start)-day(now)
if(filter===1&&over||filter===2&&!over)return
const btn=document.createElement('button');btn.className='row'+(x===e?' next':'')
btn.innerHTML=x.tile+'<span>'+x.name+'<small>'+x.date+'<u></u>'+x.time+'</small></span><label>'+(over?'已结束':now>=x.start?'进行中':n?'还有 '+n+' 天':'今天')+'</label>'+icon('M9 6l6 6-6 6',17)
btn.onclick=()=>openDetails(x);list.append(btn)})
if(!list.children.length)list.innerHTML='<p>'+(filter===1?'没有待考课程':'暂无已结束的考试')+'</p>'
}
const modal=$('#close').closest('dialog')
function openDetails(x){
selected=x
$('#pin').hidden=x.end<=Date.now()
$('#pin').onclick=()=>{if(x.end>Date.now())pinned=x;modal.close();tick();window.scrollTo({top:0,behavior:'smooth'})}
$('#detail').innerHTML=x.tile+'<h2 id="name">'+x.name+'</h2><dl>'+Object.entries({'考试日期':'2027年'+x.date,'北京时间':x.time,'临港校区':x.room,'任课教师':x.teacher,'教学班':x.c+' 班','课程编号':x.id}).map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'+(x.room.includes('、')?'<small>请在教务系统核对个人考场。</small>':'')
modal.showModal()}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
$('#save').onclick=()=>{
const x=selected,fmt=t=>new Date(t).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
const a=document.createElement('a');a.download=x.name+'.ics'
a.href=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pippen//Exam//CN','BEGIN:VEVENT','UID:'+x.id+'-202701@pippen','DTSTAMP:'+fmt(Date.now()),'DTSTART:'+fmt(x.start),'DTEND:'+fmt(x.end),'SUMMARY:'+x.name+'（拟安排）','LOCATION:临港校区 '+x.room,'END:VEVENT','END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('pippen27:'+k))??d}catch{return d}}
function store(k,v){try{localStorage.setItem('pippen27:'+k,JSON.stringify(v))}catch{$('#warn').textContent='浏览器未允许本地保存，刷新后修改将丢失。'}}
document.body.classList.toggle('dark',load('dark',matchMedia('(prefers-color-scheme: dark)').matches));theme()
$('#theme').onclick=()=>{store('dark',document.body.classList.toggle('dark'));theme()}
$('#auto').onclick=()=>{pinned=null;tick()}
const hero=$('section'),expand=$('#expand')
function focusView(on){
 hero.classList.toggle('focus',on)
 expand.innerHTML=icon(on?'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',16)+(on?'退出专注':'全屏专注')
 document.body.style.overflow=on?'hidden':''
}
focusView(false)
expand.onclick=async()=>{
 const on=!hero.classList.contains('focus');focusView(on)
 try{if(on)await hero.requestFullscreen();else if(document.fullscreenElement)await document.exitFullscreen()}catch{}
}
document.addEventListener('fullscreenchange',()=>focusView(!!document.fullscreenElement))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement)focusView(false)})
const tasks=['科研伦理与学术规范','中国特色社会主义理论与实践研究','自然辩证法概论','智能机器人基础','能源合同管理','跨文化交际与传播'].map((name,i)=>({name,i,...load('task'+i,{pct:0,due:'',note:''})}))
const extra=$('#extras'),edit=$('#edit'),pct=$('#pct')
function saveTask(t){store('task'+t.i,{pct:t.pct,due:t.due,note:t.note});if(view===1)renderTasks();else renderCalendar()}
function editTask(t){
 $('#taskname').textContent=t.name
 pct.value=t.pct;pct.oninput=()=>$('output').textContent=pct.value+'%';pct.oninput()
 $('#due').value=t.due;$('textarea').value=t.note
 $('#cancel').onclick=()=>edit.close()
 $('form').onsubmit=e=>{e.preventDefault();Object.assign(t,{pct:+pct.value,due:$('#due').value,note:$('textarea').value});edit.close();saveTask(t)}
 edit.showModal()
}
function taskRow(t){
 const div=document.createElement('div');div.className='task'
 div.innerHTML='<input type="checkbox" aria-label="完成'+t.name+'" '+(t.pct===100?'checked':'')+'><button><span>'+t.name+'<small>'+(t.due?t.due.replace('T',' ')+' 截止':'未设截止时间')+'</small></span><progress max="100" value="'+t.pct+'"></progress>'+t.pct+'% '+icon('M9 6l6 6-6 6',16)+'</button>'
 div.querySelector('input').onchange=e=>{t.pct=e.target.checked?100:0;saveTask(t)}
 div.querySelector('button').onclick=()=>editTask(t)
 return div
}
function renderTasks(){
 extra.innerHTML='<nav>已完成 '+tasks.filter(t=>t.pct===100).length+' / 6<small>仅保存在此浏览器</small></nav><div class="panel"></div>'
 tasks.forEach(t=>$('.panel').append(taskRow(t)))
}
const iso=t=>new Date(t+28800000).toISOString().slice(0,10)
let chosen=iso((data.find(x=>x.end>Date.now())||data[0]).start)
function renderCalendar(){
 const [year,m]=chosen.split('-').map(Number),first=Date.UTC(year,m-1,1)
 extra.innerHTML='<nav><button aria-label="上个月">‹</button><strong>'+year+' 年 '+m+' 月</strong><button aria-label="下个月">›</button></nav><div class="panel"><div id="grid"></div><div id="events"></div></div>'
 extra.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{chosen=iso(Date.UTC(year,m-2+2*i,1));renderCalendar()})
 const grid=$('#grid')
 grid.innerHTML=[...'一二三四五六日'].map(x=>'<small>'+x+'</small>').join('')
 for(let n=1;n<=new Date(Date.UTC(year,m,0)).getUTCDate();n++){
 const date=iso(first+(n-1)*86400000),b=document.createElement('button')
 if(n===1)b.style.gridColumnStart=(new Date(first).getUTCDay()+6)%7+1
 const es=data.filter(x=>iso(x.start)===date),ts=tasks.filter(t=>t.due.startsWith(date))
 b.innerHTML=n+'<div>'+'<i></i>'.repeat(es.length)+'<i class="due"></i>'.repeat(ts.length)+'</div>'
 b.setAttribute('aria-label',date+'，'+es.length+' 场考试，'+ts.length+' 项作业')
 b.className=(date===chosen?'picked ':'')+(date===iso(Date.now())?'today':'')
 b.onclick=()=>{chosen=date;renderCalendar()};grid.append(b)
 if(date!==chosen)continue
 const box=$('#events')
 box.innerHTML='<small>'+m+'月'+n+'日　'+es.length+' 场考试 · '+ts.length+' 项作业截止</small>'
 es.forEach(x=>{const btn=document.createElement('button');btn.className='row';btn.innerHTML=x.tile+'<span>'+x.name+'<small>'+x.time+'　'+x.room+'</small></span>'+icon('M9 6l6 6-6 6');btn.onclick=()=>openDetails(x);box.append(btn)})
 ts.forEach(t=>box.append(taskRow(t)))
 }
}
const views=[...document.querySelectorAll('#views button')]
views.forEach((b,i)=>{
 b.prepend(document.createRange().createContextualFragment(icon(['M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1','M5 4h14v17H5ZM9 2h6v5H9ZM9 14l2 2 4-5',calendar][i],18)))
 b.onclick=()=>{view=i;views.forEach((v,j)=>v.setAttribute('aria-pressed',i===j));$('#schedule').hidden=!!i;extra.hidden=!i;if(i===1)renderTasks();if(i===2)renderCalendar();tick()}
})
views[0].click();setInterval(tick,1000)
