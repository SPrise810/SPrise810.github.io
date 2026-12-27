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
let filter=0,key='',selected
const tabs=[...document.querySelectorAll('#tabs button')]
tabs.forEach((b,i)=>b.onclick=()=>{filter=i;tick()})
function tick(now=Date.now()){
const e=data.find(x=>x.end>now),live=e&&now>=e.start
let s=e?Math.ceil(((live?e.end:e.start)-now)/1000):0
$('#timer').innerHTML=e?[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map((n,i)=>'<b>'+pad(n)+'</b><em>'+'天时分秒'[i]+'</em>').join(''):''
const k=[filter,day(now),e?.id,live].join();if(k===key)return;key=k
$('#today').textContent=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'long',day:'numeric',weekday:'short'}).format(now)
$('#label').innerHTML=icon('M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',17)+(e?live?'正在考试 · 距离结束':'距离下一场考试':'本学期考试已结束')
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
const modal=$('dialog')
function openDetails(x){
selected=x
$('#detail').innerHTML=x.tile+'<h2 id="name">'+x.name+'</h2><dl>'+Object.entries({'考试日期':'2027年'+x.date,'北京时间':x.time,'临港校区':x.room,'任课教师':x.teacher,'教学班':x.c+' 班','课程编号':x.id}).map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'+(x.room.includes('、')?'<small>请在教务系统核对个人考场。</small>':'')
modal.showModal()}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
$('#save').onclick=()=>{
const x=selected,fmt=t=>new Date(t).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
const a=document.createElement('a');a.download=x.name+'.ics'
a.href=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pippen//Exam//CN','BEGIN:VEVENT','UID:'+x.id+'-202701@pippen','DTSTAMP:'+fmt(Date.now()),'DTSTART:'+fmt(x.start),'DTEND:'+fmt(x.end),'SUMMARY:'+x.name+'（拟安排）','LOCATION:临港校区 '+x.room,'END:VEVENT','END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
tick();setInterval(tick,1000)
