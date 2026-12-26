const r=params.get("r")||"1";
start(()=>{bar("index.html");el("h1",app,t().robo+" "+r);
const way=el("div",app,null,"path");
LIST[r].forEach((name,i)=>{const id=r+"-"+(i+1),s=lessonState(id),ready=AVAILABLE.includes(id);
 const a=link(way,"pages/somo.html?id="+id,null,"block step "+(i%2?"right ":"left ")+s+(ready?"":" soon"));el("span",a,i+1,"num");el("b",a,tr(name));if(s)pic(a,"bendera","flag")});
pic(way,"mto","river")});
