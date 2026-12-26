start(()=>{const id=params.get("id");
if(id){const [r,s]=id.split("-"),item=SUMMARIES[r]?.[s];bar("pages/muhtasari.html");if(!item){el("p",app,t().soon);return}el("h1",app,tr(item.title));renderSummaryPoints(app,item.points);return}
bar("index.html");el("h1",app,t().summaries);for(const r in SUMMARIES){el("h2",app,t().robo+" "+r);for(const s in SUMMARIES[r])link(app,"pages/muhtasari.html?id="+r+"-"+s,Number(s)+". "+tr(SUMMARIES[r][s].title),"block r"+r+" row")}});
