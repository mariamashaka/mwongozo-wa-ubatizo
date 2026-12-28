const r=params.get("r")||"1";let fresh=false;
start(()=>{bar("index.html");el("h1",app,t().robo+" "+r);
const way=el("div",app,null,"path");
LIST[r].forEach((name,i)=>{const id=r+"-"+(i+1),s=M[id+":state"]||"",ready=AVAILABLE.includes(id);
 const a=link(way,"pages/somo.html?id="+id,null,"block step "+(i%2?"right ":"left ")+s+(ready?"":" soon"));el("span",a,i+1,"num");const b=el("b",a,tr(name));if(s){el("span",b,ICON[s]+(s==="done"?P().done:s==="wrong"?P().wrong.replace(/[:]\s*$/,"").trim():P().started),"badge "+s)}if(s==="done")pic(a,"bendera","flag")});
pic(way,"mto","river");if(!fresh){fresh=true;refresh(LIST[r].map((_,i)=>r+"-"+(i+1))).then(draw)}});
