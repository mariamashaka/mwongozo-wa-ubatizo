function abbrevPage(){el("h2",app,t().abbrev);FRONT.abbreviations.forEach(row=>{const c=el("div",app,"","card");el("b",c,row[0]);el("div",c,row[M.lang==="sw"?1:M.lang==="en"?2:3]||row[2]||"")})}
start(()=>{bar("index.html");abbrevPage()});
