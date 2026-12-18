const KEY='aurora-life-v1';
const defaults={tasks:[],events:[],exams:[],sessions:[],habits:[{id:1,title:'مطالعه با تمرکز',done:false},{id:2,title:'مرور مطالب',done:false},{id:3,title:'آماده‌سازی فردا',done:false}],meals:[],journals:[],goal:'',steps:[],media:[]};
let data=load();
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
const $=id=>document.getElementById(id);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function empty(arr){return arr.length?null:'<p class="empty">هنوز موردی ثبت نشده است.</p>'}
function row(text,sub='',del=''){return `<div class="item"><label>${esc(text)}${sub?`<small class="muted" style="display:block">${esc(sub)}</small>`:''}</label>${del}</div>`}
function render(){
 const done=data.tasks.filter(x=>x.done).length, hd=data.habits.filter(x=>x.done).length;
 $('taskStat').textContent=`${done}/${data.tasks.length}`;$('studyStat').textContent=data.sessions.reduce((a,x)=>a+x.minutes,0);$('habitStat').textContent=`${hd}/${data.habits.length}`;
 $('homeTasks').innerHTML=empty(data.tasks)||data.tasks.slice(0,5).map(t=>`<div class="item ${t.done?'done':''}"><input type="checkbox" data-task="${t.id}" ${t.done?'checked':''}><label>${esc(t.title)}<small class="muted" style="display:block">${esc(t.subject)}</small></label></div>`).join('');
 $('homeGoal').textContent=data.goal||'هنوز هدفی ثبت نکرده‌ای.';$('homeProgress').style.width=(data.tasks.length?done/data.tasks.length*100:0)+'%';$('progressText').textContent=`${done} مورد از ${data.tasks.length} وظیفه انجام شده است.`;
 $('homeEvents').innerHTML=empty(data.events)||data.events.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4).map(e=>row(e.title,e.date)).join('');
 $('taskList').innerHTML=empty(data.tasks)||data.tasks.map(t=>`<div class="item ${t.done?'done':''}"><input type="checkbox" data-task="${t.id}" ${t.done?'checked':''}><label>${esc(t.title)}<small class="muted" style="display:block">${esc(t.subject)}</small></label><button class="btn danger small" data-del="tasks" data-id="${t.id}">حذف</button></div>`).join('');
 $('eventList').innerHTML=empty(data.events)||data.events.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>row(e.title,e.date,`<button class="btn danger small" data-del="events" data-id="${e.id}">حذف</button>`)).join('');
 $('examList').innerHTML=empty(data.exams)||data.exams.map(e=>row(`${e.name} · ${e.score}%`,e.subject,`<button class="btn danger small" data-del="exams" data-id="${e.id}">حذف</button>`)).join('');
 $('sessionList').innerHTML=empty(data.sessions)||data.sessions.slice().reverse().map(s=>row(`${s.minutes} دقیقه تمرکز`,new Date(s.date).toLocaleString('fa-IR'))).join('');
 $('habitList').innerHTML=data.habits.map(h=>`<div class="item ${h.done?'done':''}"><input type="checkbox" data-habit="${h.id}" ${h.done?'checked':''}><label>${esc(h.title)}</label><button class="btn danger small" data-del="habits" data-id="${h.id}">حذف</button></div>`).join('');
 $('mealList').innerHTML=empty(data.meals)||data.meals.map(m=>row(m.text,m.type+' · '+m.date,`<button class="btn danger small" data-del="meals" data-id="${m.id}">حذف</button>`)).join('');
 $('journalList').innerHTML=empty(data.journals)||data.journals.map(j=>row(j.text,j.mood+' · '+j.date,`<button class="btn danger small" data-del="journals" data-id="${j.id}">حذف</button>`)).join('');
 $('goalInput').value=data.goal;$('goalSteps').innerHTML=empty(data.steps)||data.steps.map(s=>`<div class="item ${s.done?'done':''}"><input type="checkbox" data-step="${s.id}" ${s.done?'checked':''}><label>${esc(s.text)}</label><button class="btn danger small" data-del="steps" data-id="${s.id}">حذف</button></div>`).join('');
 $('mediaList').innerHTML=empty(data.media)||data.media.map(m=>row(m.name,m.type,`<button class="btn danger small" data-del="media" data-id="${m.id}">حذف</button>`)).join('');
 $('statTasks').textContent=done;$('statMinutes').textContent=data.sessions.reduce((a,x)=>a+x.minutes,0);$('statExams').textContent=data.exams.length;
 $('scoreBars').innerHTML=empty(data.exams)||data.exams.map(e=>`<div style="margin:12px 0"><div class="row between"><small>${esc(e.subject)} · ${esc(e.name)}</small><b>${e.score}%</b></div><div class="progress"><i style="width:${e.score}%"></i></div></div>`).join('');
}
function add(id,obj){data[id].push({id:Date.now()+Math.random(),...obj});save()}
$('addTask').onclick=()=>{let title=$('taskTitle').value.trim();if(!title)return;add('tasks',{title,subject:$('taskSubject').value,done:false});$('taskTitle').value=''};
$('addEvent').onclick=()=>{let title=$('eventTitle').value.trim(),date=$('eventDate').value;if(!title||!date)return alert('عنوان و تاریخ را وارد کن.');add('events',{title,date});$('eventTitle').value=''};
$('addExam').onclick=()=>{let name=$('examName').value.trim(),score=Number($('examScore').value);if(!name||!Number.isFinite(score)||score<0||score>100)return alert('نام آزمون و درصد معتبر ۰ تا ۱۰۰ را وارد کن.');add('exams',{name,score,subject:$('examSubject').value});$('examName').value='';$('examScore').value=''};
$('addHabit').onclick=()=>{let title=$('habitTitle').value.trim();if(!title)return;add('habits',{title,done:false});$('habitTitle').value=''};
$('resetHabits').onclick=()=>{data.habits.forEach(h=>h.done=false);save()};
$('addMeal').onclick=()=>{let text=$('mealText').value.trim();if(!text)return;add('meals',{text,type:$('mealType').value,date:new Date().toLocaleDateString('fa-IR')});$('mealText').value=''};
$('addJournal').onclick=()=>{let text=$('journalText').value.trim();if(!text)return;add('journals',{text,mood:$('mood').value,date:new Date().toLocaleDateString('fa-IR')});$('journalText').value=''};
$('saveGoal').onclick=()=>{data.goal=$('goalInput').value.trim();save()};
$('addStep').onclick=()=>{let text=$('goalStep').value.trim();if(!text)return;add('steps',{text,done:false});$('goalStep').value=''};
$('addMedia').onclick=()=>{let name=$('mediaName').value.trim();if(!name)return;add('media',{name,type:$('mediaType').value});$('mediaName').value=''};
document.addEventListener('change',e=>{
 if(e.target.dataset.task){let x=data.tasks.find(t=>t.id==e.target.dataset.task);if(x)x.done=e.target.checked;save()}
 if(e.target.dataset.habit){let x=data.habits.find(t=>t.id==e.target.dataset.habit);if(x)x.done=e.target.checked;save()}
 if(e.target.dataset.step){let x=data.steps.find(t=>t.id==e.target.dataset.step);if(x)x.done=e.target.checked;save()}
});
document.addEventListener('click',e=>{let b=e.target.closest('[data-del]');if(b){let k=b.dataset.del,id=b.dataset.id;data[k]=data[k].filter(x=>x.id!=id);save()}});
function page(p){document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('hidden',x.dataset.view!==p));document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===p));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>page(b.dataset.page));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>page(b.dataset.go));
let remaining=1500,interval=null;
function showTimer(){ $('timer').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0')}
$('focusLength').onchange=()=>{remaining=Number($('focusLength').value)*60;showTimer()};
$('timerStart').onclick=()=>{if(interval)return;interval=setInterval(()=>{remaining--;showTimer();if(remaining<=0){clearInterval(interval);interval=null;let mins=Number($('focusLength').value);add('sessions',{minutes:mins,date:new Date().toISOString()});alert('آفرین! جلسه تمرکز ثبت شد.');remaining=mins*60;showTimer()}},1000)};
$('timerPause').onclick=()=>{clearInterval(interval);interval=null};$('timerReset').onclick=()=>{clearInterval(interval);interval=null;remaining=Number($('focusLength').value)*60;showTimer()};
function download(){let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='aurora-life-backup.json';a.click();URL.revokeObjectURL(a.href)}
$('exportData').onclick=$('exportData2').onclick=download;
$('importFile').onchange=async e=>{try{let obj=JSON.parse(await e.target.files[0].text());data={...defaults,...obj};save();alert('پشتیبان بازیابی شد.')}catch{alert('فایل پشتیبان معتبر نیست.')}};
$('clearData').onclick=()=>{if(confirm('همه اطلاعات این برنامه پاک شود؟')){data=structuredClone(defaults);save()}};
$('todayText').textContent=new Date().toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
$('eventDate').value=new Date().toISOString().slice(0,10);
let deferredPrompt;$('installBtn').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();deferredPrompt=null}};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('installBtn').hidden=false});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
render();showTimer();