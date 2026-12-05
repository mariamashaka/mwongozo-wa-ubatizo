const T={
sw:{i:0,v:164,motto:"Hatua moja kwa wakati",robo:"Robo",somo:"Somo",back:"← Nyuma",soon:"Somo hili bado halijawekwa.",mark:"Nimesoma",simple:"Kwa maneno rahisi (si maandishi rasmi)",mine:"Maelezo yangu",ask:"Maswali kwa mwalimu",all:"Maswali yangu kwa mwalimu",copy:"Nakili",save:"Hifadhi nakala",wrong:"Bado. Soma tena:",right:"Sahihi!",verse:"Fungu la kukariri"},
en:{i:1,v:1,motto:"One step at a time",robo:"Quarter",somo:"Lesson",back:"← Back",soon:"This lesson is not added yet.",mark:"I have read it",simple:"In simple words (not the official text)",mine:"My notes",ask:"Questions for the teacher",all:"My questions for the teacher",copy:"Copy",save:"Save a backup",wrong:"Not yet. Read again:",right:"Correct!",verse:"Memory verse"},
ru:{i:2,v:400,motto:"По одному шагу",robo:"Четверть",somo:"Урок",back:"← Назад",soon:"Этот урок ещё не добавлен.",mark:"Прочитано",simple:"Простыми словами (не официальный текст)",mine:"Мои заметки",ask:"Вопросы к учителю",all:"Мои вопросы к учителю",copy:"Копировать",save:"Сохранить копию",wrong:"Пока нет. Перечитай:",right:"Верно!",verse:"Стих для заучивания"}};
const BOOKS={ECC:["Mhubiri","Ecclesiastes","Екклесиаст"],"2CO":["2 Wakorintho","2 Corinthians","2 Коринфянам"],REV:["Ufunuo","Revelation","Откровение"],DAN:["Danieli","Daniel","Даниил"],JAS:["Yakobo","James","Иакова"],MAT:["Mathayo","Matthew","Матфея"],"1JN":["1 Yohana","1 John","1 Иоанна"],"1TH":["1 Wathesalonike","1 Thessalonians","1 Фессалоникийцам"],"2PE":["2 Petro","2 Peter","2 Петра"],JHN:["Yohana","John","Иоанна"],JER:["Yeremia","Jeremiah","Иеремия"],PSA:["Zaburi","Psalm","Псалом"],ISA:["Isaya","Isaiah","Исаия"]};
const AVAILABLE=["4-6"];
const path=id=>{const [r,s]=id.split("-");return "data/robo"+r+"/somo-"+s+".json"};
let M={},LIST={},view={page:"home"},cache={};
try{M=JSON.parse(localStorage.getItem("ubatizo"))||{}}catch(e){}
const store=()=>{try{localStorage.setItem("ubatizo",JSON.stringify(M))}catch(e){}};
const app=document.getElementById("app");
const t=()=>T[M.lang||"sw"];
function el(tag,parent,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;parent.appendChild(e);return e}
function btn(p,text,fn,cls){const b=el("button",p,text,cls);b.onclick=fn;return b}
function ref(p,r){const [b,c,v]=r.split("."),a=el("a",p,BOOKS[b][t().i]+" "+c+":"+v,"ref");a.href="https://www.bible.com/bible/"+t().v+"/"+r;a.target="_blank";a.rel="noopener"}
function note(p,label,key){el("div",p,label);const a=el("textarea",p);a.value=M[key]||"";a.oninput=()=>{M[key]=a.value;store()}}
function state(sec,id){const qs=sec.questions.filter(q=>q.quiz);const ans=qs.map(q=>M[id+":a"+q.n]);
 if(qs.some((q,i)=>ans[i]!==undefined&&ans[i]!==q.quiz.answer))return "wrong";
 if(qs.length&&qs.every((q,i)=>ans[i]===q.quiz.answer))return "done";
 return M[id+":read"+sec.day]?(qs.length?"read":"done"):""}
function lessonState(id){if(M[id+":done"])return "done";return M[id+":read"]?"read":""}
function top(){for(const l in T)btn(app,l.toUpperCase(),()=>{M.lang=l;store();draw()},(M.lang||"sw")==l?"read":"");
 if(view.page!="home")btn(app,t().back,()=>{view={page:"home"};draw()})}
function home(){el("h1",app,"Mwongozo wa Ubatizo");el("p",app,t().motto);
 for(const r in LIST){const d=el("details",app);d.open=M.open==r||(!M.open&&r=="4");el("summary",d,t().robo+" "+r);
  d.ontoggle=()=>{if(d.open){M.open=r;store()}};
  LIST[r].forEach((name,i)=>{const id=r+"-"+(i+1);btn(d,(i+1)+". "+name,()=>{view={page:"lesson",id,name};draw()},"wide "+lessonState(id))})}
 btn(app,t().all,()=>{view={page:"asks"};draw()},"wide");
 btn(app,t().save,()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(M)],{type:"application/json"}));a.download="ubatizo-nakala.json";a.click()},"wide")}
function asks(){el("h2",app,t().all);const text=Object.keys(M).filter(k=>k.includes(":ask")&&M[k]).map(k=>{const [id,n]=k.split(":ask"),[r,s]=id.split("-");return "Robo "+r+", Somo "+s+", swali "+n+": "+M[k]}).join("\n");
 el("div",app,text||"—","card official");btn(app,t().copy,()=>navigator.clipboard.writeText(text))}
function lesson(){const {id,name}=view;el("h2",app,name);
 const mark=()=>btn(app,t().mark,()=>{M[id+":read"]=!M[id+":read"];store();draw()},"wide "+(M[id+":read"]?"read":""));
 if(!AVAILABLE.includes(id)){el("p",app,t().soon);mark();return}
 const L=cache[id];if(!L){el("p",app,"...");fetch(path(id)).then(r=>r.json()).then(j=>{cache[id]=j;draw()}).catch(()=>el("p",app,path(id)+" ?"));return}
 el("b",app,t().verse+": ");L.fungu_ref.forEach(r=>ref(app,r));
 for(const k of ["fungu","kusudi","utangulizi"])if(L[k]){el("h3",app,k=="fungu"?t().verse:k=="kusudi"?"Kusudi":"Utangulizi");el("div",app,L[k],"official")}
 L.sections.forEach(sec=>{const d=el("details",app);d.open=view.sec==sec.day;
  el("summary",d,sec.day+": "+sec.title,state(sec,id));d.ontoggle=()=>{if(d.open)view.sec=sec.day;else if(view.sec==sec.day)view.sec=null};
  sec.questions.forEach(q=>{const c=el("div",d,"","card");el("b",c,q.n+". "+q.swali);el("div",c);q.refs.forEach(r=>ref(c,r));
   if(q.rasmi)el("div",c,q.rasmi,"official");
   if(q.muhtasari){const s=el("details",c);el("summary",s,t().simple);el("div",s,q.muhtasari)}
   if(q.quiz){const key=id+":a"+q.n,a=M[key];el("p",c,q.quiz.q);
    q.quiz.options.forEach((o,i)=>btn(c,o,()=>{M[key]=i;store();finish(L,id);draw()},"wide "+(a===i?(i===q.quiz.answer?"done":"wrong"):"")));
    if(a!==undefined){const ok=a===q.quiz.answer;el("div",c,ok?t().right:t().wrong,ok?"done":"wrong");if(!ok)ref(c,q.quiz.hint)}}
   note(c,t().mine,id+":my"+q.n);note(c,t().ask,id+":ask"+q.n)});
  btn(d,t().mark,()=>{M[id+":read"+sec.day]=!M[id+":read"+sec.day];store();finish(L,id);draw()},"wide "+(M[id+":read"+sec.day]?"read":""))});
 mark()}
function finish(L,id){M[id+":done"]=L.sections.every(s=>state(s,id)=="done");store()}
function draw(){const y=scrollY;app.textContent="";top();({home,lesson,asks})[view.page]();scrollTo(0,y)}
fetch("data/lessons.json").then(r=>r.json()).then(j=>{LIST=j;draw()}).catch(()=>app.textContent="data/lessons.json ?");
