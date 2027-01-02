let fresh=false;
start(()=>{bar();if(!fresh){fresh=true;refresh(Object.keys(LIST).flatMap(r=>LIST[r].map((_,i)=>r+"-"+(i+1)))).then(draw)}
const nav=app.querySelector(".bar");const mark=pic(nav,"nembo","emblem brand-mark");nav.insertBefore(mark,nav.querySelector(".grow"));
const hero=el("header",app,null,"hero");pic(hero,"mlima","scene");
el("h1",app,L3("Mwongozo wa Ubatizo","Путеводитель по крещению","Baptism Guide"));el("p",app,t().motto,"motto");
for(const r in LIST){const ids=LIST[r].map((_,i)=>r+"-"+(i+1)),n=ids.filter(id=>M[id+":done"]).length;
 const a=link(app,"pages/robo.html?r="+r,null,"block robo r"+r);el("b",a,t().robo+" "+r);el("span",a,n+" / "+ids.length);const m=el("i",a,null,"meter");el("i",m).style.width=(100*n/ids.length)+"%"}
 const vow=link(app,"pages/ahadi.html",null,"block vow-link");pic(vow,"kitabu","vow-art");const vt=el("span",vow,null,"vow-copy");el("b",vt,t().vowTitle);el("small",vt,t().vowSub);el("small",vt,t().vowEn);
const g=el("div",app,null,"tiles");
[["muhtasari.html",t().summaries,"kitabu"],["utangulizi.html",t().intro,"taa"],["vifupisho.html",t().abbrev,"gombo"],["kuhusu.html",t().about,"njiwa"]].forEach(([h,x,i])=>{const a=link(g,"pages/"+h,null,"block tile");pic(a,i);el("b",a,x)});});
