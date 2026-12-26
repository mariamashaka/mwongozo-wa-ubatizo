function abbrevPage(){el("h2",app,t().abbrev);FRONT.abbreviations.forEach(row=>{const c=el("div",app,"","card");el("b",c,row[0]);const own=row[M.lang==="sw"?1:M.lang==="en"?2:3],en=row[2];if(en)el("div",c,en,"orig");if(own&&own!==en)el("div",c,own)})}
start(()=>{bar("index.html");abbrevPage()});
