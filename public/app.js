(function(){
try{if(/[?&]mock\b/.test(location.search))document.documentElement.classList.add("mock")}catch(e){}
const D=window.BA_DATA||{recipes:[],drops:[],news:[],functionalities:[]};
const TOOLS={chatgpt:"ChatGPT",claude:"Claude",rovo:"Jira/Rovo"};
const R=D.recipes;
const WHAT={};R.forEach(r=>{if(r.what)WHAT[r.id]=r.what});
const IN_COL=["blue","green","orange"];
const PAST=D.drops.slice().sort((a,b)=>b.n-a.n);
const LATEST=PAST[0]||{n:0,date:"",title:"",summary:""};
const DROP={n:LATEST.n,date:LATEST.date,title:LATEST.title,summary:LATEST.summary,items:D.functionalities.map(f=>Object.assign({},f,{fresh:f.drop===LATEST.n}))};
const NEWS={global:[],mk:[]};D.news.forEach(n=>{(NEWS[n.region]||NEWS.global).push(Object.assign({},n,{fresh:n.drop===LATEST.n}))});
const srcLink=(name,url)=>url?'<a href="'+url+'" target="_blank" rel="noopener">'+(name||"Source")+'</a>':'<a href="#drop-'+LATEST.n+'">'+(name||"Source")+'</a>';
const $=s=>document.querySelector(s);
const byId=id=>R.find(r=>r.id===id);
let state="normal",filt={role:null,task:null,tool:null},tool=null;
function load(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let tried=load("ba-tried",[]);
const roleLabel=r=>r==="both"?"Product + project":r==="product"?"Product":"Project";

function card(r){return '<a class="card rcard" href="#recipe-'+r.id+'"><div class="mini" aria-hidden="true">'+r.inputs.slice(0,2).map((x,i)=>'<span class="brick '+IN_COL[i]+'">'+x+'</span>').join('<span class="plus">+</span>')+'<span class="plus">=</span><span class="brick yellow">'+r.out+'</span></div><h3>'+r.name+'</h3><div class="meta">'+r.tools.map(t=>'<span class="chip tool">'+TOOLS[t]+'</span>').join("")+'<span class="chip">'+r.min+' min</span>'+(r.guest?'<span class="chip guest">Guest · MK</span>':'')+(r.fresh?'<span class="chip newchip">New</span>':'')+'</div></a>'}
function subscribe(id){id=id||"subscribe";return '<section class="subband" id="'+id+'"><div class="wrap"><div class="head" style="margin:0"><span class="eyebrow" style="color:var(--yellow)">Free weekly AI news</span><h2>Get the Loot Drop</h2><p class="muted">Learn from the loot others dropped along the way. What changed in AI this week, and the recipe it changes. One short email every Monday.</p></div><form class="subf" novalidate><label class="lab" for="'+id+'-email">Email</label><div class="rowf"><input class="field" id="'+id+'-email" type="email" autocomplete="email" placeholder="you@company.com"><button class="btn y" type="submit">Subscribe</button></div><p class="msg" role="status" aria-live="polite"></p><p class="legal">Only used to send the Loot Drop. Unsubscribe in one click. <a href="#feed">Privacy</a></p><p class="hint">Mockup: try "taken@x.com", "fail@x.com" or a bad email.</p></form></div></section>'}
function next(r){return '<a class="card next" href="#recipe-'+r.id+'"><span class="eyebrow">Next recipe</span><h3>'+r.name+'</h3><span class="muted small">'+r.min+' min · '+r.tools.map(t=>TOOLS[t]).join(", ")+'</span></a>'}
const errBox=(t)=>'<div class="card state err"><h3>'+t+'</h3><p class="muted">Check your connection and try again.</p><button class="btn line" type="button" data-retry>Try again</button></div>';

function feedView(){
  const start=["raci-matrix","prd-draft","status-report"].map(byId);
  let drop;
  if(state==="loading") drop='<div class="skel"></div>';
  else if(state==="error") drop=errBox("Couldn't load the Loot Drop");
  else if(state==="empty") drop='<div class="card state"><h3>The first Loot Drop lands Monday</h3><p class="muted">Try a recipe above while you wait.</p></div>';
  else drop='<a class="card dropcard" href="#drop-1"><span class="num">AI news · Loot Drop #'+DROP.n+' · '+DROP.date+'</span><h3>'+DROP.title+'</h3><ul class="droplist">'+DROP.items.slice(0,3).map(it=>'<li><span class="brick blue" aria-hidden="true">New</span><span>'+it.h.replace("[Sample] ","")+'</span></li>').join("")+'</ul><span class="small" style="font-weight:700;color:var(--blue)">Read all '+DROP.items.length+' changes</span></a>';
  return ''+
  '<section class="hero"><div class="wrap"><div class="copy"><span class="eyebrow">For product and project managers</span><h1>Remember when Jim was asked to prepare something he’d never heard of?</h1><p>Your boss wants a RACI matrix by 5. We explain what it is, then show you how to build it with <span class="ai">AI</span>, step by step.</p><div class="btnrow"><a class="btn" href="#recipe-raci-matrix">Build a RACI matrix</a><a class="btn line" href="#subscribe">Get the Loot Drop</a></div></div>'+
   '<div class="scene play" id="scene" role="img" aria-label="Your manager asks for a RACI matrix by 5. Bricks labelled meeting notes, team list and project plan stack up, an AI brick snaps on top, and a finished RACI matrix comes out."><span class="lbl" style="left:6%;top:6%">Your pieces</span><div class="bubble"><b>"Can you send me a RACI matrix by 5?"</b><span>Your manager, 4:12 PM</span></div>'+
   '<div class="plate"></div><span class="brick blue sb sb1">Meeting notes</span><span class="brick green sb sb2">Team list</span><span class="brick orange sb sb3">Project plan</span><span class="brick red sb sbt">+ AI</span>'+
   '<span class="arrowx" aria-hidden="true">&rarr;</span><div class="docout"><span class="t">RACI matrix</span><i></i><i></i><i></i><span class="ok">Sent at 4:30 PM</span></div></div></div></section>'+
  searchSection()+
  '<section class="story band"><div class="wrap"><div class="head"><span class="eyebrow">How it works</span><h2>Every PM task is a pile of pieces</h2></div><ol class="steps3">'+
   '<li><div class="art" aria-hidden="true"><span class="brick blue">Notes</span><span class="brick green">Tickets</span><span class="brick orange">Calls</span></div><span class="n">1 · Gather</span><h3>Grab what you already have</h3><p>Notes, tickets, transcripts, feedback.</p></li>'+
   '<li><div class="art" aria-hidden="true"><div class="stack"><span class="brick red">ChatGPT · Claude · Rovo</span><span class="brick blue" style="width:150px">Your pieces</span></div></div><span class="n">2 · Snap</span><h3>Follow a recipe</h3><p>Steps and a copy-ready prompt for the tool you use.</p></li>'+
   '<li><div class="art" aria-hidden="true"><span class="brick yellow" style="padding:18px 26px;font-size:1rem">PRD · Status report · Sprint plan</span></div><span class="n">3 · Ship</span><h3>Get finished work</h3><p>A real doc in minutes. You edit, you own it.</p></li>'+
  '</ol></div></section>'+
  '<section><div class="wrap"><div class="head"><span class="eyebrow">Start here</span><h2>Pick a task you did this week</h2></div><div class="grid3">'+start.map(card).join("")+'</div><div class="btnrow" style="margin-top:24px"><a class="btn line" href="#recipes">See all '+R.length+' recipes</a><a class="btn line" href="#make">Make your own recipe</a></div></div></section>'+
  '<section class="band"><div class="wrap droprow"><div class="head" style="margin:0"><span class="eyebrow">Weekly AI news</span><h2>Loot Drops are the news</h2><p style="font-size:1.15rem;font-weight:600">Learn from the loot others dropped along the way.</p><p class="muted">Every Monday: what changed in AI tools, what it means for your job, and the recipe it touches.</p></div>'+drop+'</div></section>'+
  subscribe();
}

const CATS=[["features","New features","blue"],["updates","Tool updates","green"],["pricing","Pricing & plans","orange"],["tips","Tips & tricks","red"]];
let dropCat=null,newsTab="global";
function dropView(){
  if(state==="loading") return '<div class="wrap"><div class="page-head"><div class="skel" style="height:120px"></div></div><section><div class="skel"></div></section></div>'+subscribe();
  if(state==="error") return '<div class="wrap"><section>'+errBox("Couldn't load the news")+'<div style="margin-top:20px">'+next(byId("prd-draft"))+'</div></section></div>'+subscribe();
  const catName=c=>(CATS.find(x=>x[0]===c)||[,""])[1], catCol=c=>(CATS.find(x=>x[0]===c)||[,,"blue"])[2];
  const TYPECOL={Meetup:"blue",Conference:"red",Workshop:"orange","Guest recipe":"green"};
  const nlist=NEWS[newsTab];
  const news=nlist.map(n=>newsTab==="global"
    ?'<article class="card item">'+(n.fresh?'<div class="meta"><span class="chip newchip">New this week</span></div>':'')+'<h3>'+n.h+'</h3><p class="why"><b>Why it matters:</b> '+n.why+'</p><div class="links2">'+srcLink(n.src,n.url)+'</div></article>'
    :'<article class="card item"><div class="meta"><span class="brick '+TYPECOL[n.type]+' catb">'+n.type+'</span>'+(n.fresh?'<span class="chip newchip">New this week</span>':'')+(n.where?'<span class="chip">'+n.where+' · '+n.date+'</span>':'')+'</div><h3>'+n.h+'</h3><p>'+n.why+'</p><div class="links2">'+(n.rec?'<a href="#recipe-'+n.rec+'">Open the guest recipe</a>':(n.url?'<a href="'+n.url+'" target="_blank" rel="noopener">Details and sign-up</a>':'<a href="#drop-'+LATEST.n+'">Details and sign-up</a>'))+'</div></article>').join("");
  const seg='<div class="seg" role="tablist" aria-label="News region"><button type="button" role="tab" data-news="global" aria-selected="'+(newsTab==="global")+'">Global <span class="cnt">'+NEWS.global.length+'</span></button><button type="button" role="tab" data-news="mk" aria-selected="'+(newsTab==="mk")+'">North Macedonia <span class="cnt">'+NEWS.mk.length+'</span></button></div>';
  const list=DROP.items.filter(it=>!dropCat||it.cat===dropCat);
  let items=list.length?list.map(it=>{const r=byId(it.rec);return '<article class="card item"><div class="meta"><span class="brick '+catCol(it.cat)+' catb">'+catName(it.cat)+'</span><span class="chip">'+roleLabel(it.tag)+'</span>'+(it.fresh?'<span class="chip newchip">New this week</span>':'')+'</div><h3>'+it.h+'</h3><p class="why"><b>For your job:</b> '+it.why+'</p><div class="links2"><a href="#recipe-'+r.id+'">Recipe: '+r.name+'</a>'+srcLink(it.src,it.url)+'</div></article>'}).join(""):'<div class="card state"><h3>Nothing in this category this week</h3><button class="btn line" type="button" data-cat="">Show all</button></div>';
  const counts=c=>DROP.items.filter(it=>it.cat===c).length;
  const chips='<div class="fgroup catbar" role="group" aria-label="Categories"><button type="button" class="fchip" data-cat="" aria-pressed="'+(!dropCat)+'">All <span class="cnt">'+DROP.items.length+'</span></button>'+CATS.map(c=>'<button type="button" class="fchip" data-cat="'+c[0]+'" aria-pressed="'+(dropCat===c[0])+'">'+c[1]+' <span class="cnt">'+counts(c[0])+'</span></button>').join("")+'</div>';
  return '<div class="wrap"><div class="page-head"><span class="eyebrow" style="color:var(--red)">Loot Drops</span><h1>AI news for PMs</h1><p class="muted" style="font-size:1.15rem">What changed this week, and what it means for your job. Learn from the loot others dropped along the way.</p><div class="dropmeta"><span class="num">Loot Drop #'+DROP.n+' · '+DROP.date+'</span><span class="muted small">'+DROP.title+'</span></div></div>'+
   '<section style="padding-top:20px"><div class="newscols">'+
    '<div class="block"><div class="bhead"><span class="brick blue catb" aria-hidden="true">1</span><h2>News</h2></div><p class="muted">'+(newsTab==="global"?"What happened in AI and product this week.":"Meetups, conferences and workshops in North Macedonia, plus guest recipes from local PMs.")+'</p>'+seg+'<div class="items">'+news+'</div></div>'+
    '<div class="block"><div class="bhead"><span class="brick yellow catb" aria-hidden="true">2</span><h2>Functionalities</h2></div><p class="muted">What changed inside ChatGPT, Claude and Jira/Rovo, and the recipe it touches.</p>'+chips+'<div class="items">'+items+'</div></div>'+
   '</div><div class="pastdrops"><h2>Past Loot Drops</h2><p class="muted">Every issue stays here, newest first.</p><div style="display:grid;gap:12px">'+PAST.map(d=>'<a class="card past" href="#drop-1"><span class="num" style="color:var(--red);font-weight:700">Loot Drop #'+d.n+' · '+d.date+(d.n===DROP.n?' · this week':'')+'</span><span>'+d.title+'</span></a>').join("")+'</div></div></section></div>'+subscribe();
}

function libraryView(){
  const tasks=[...new Set(R.map(r=>r.task))];
  const fg=(k,label,opts)=>'<div class="fgroup" role="group" aria-label="'+label+'"><span class="lbl">'+label+'</span>'+opts.map(([v,t])=>'<button type="button" class="fchip" data-f="'+k+'" data-v="'+v+'" aria-pressed="'+(filt[k]===v)+'">'+t+'</button>').join("")+'</div>';
  const list=R.filter(r=>(!filt.role||r.role===filt.role||r.role==="both")&&(!filt.task||r.task===filt.task)&&(!filt.tool||r.tools.includes(filt.tool)));
  let body;
  if(state==="loading") body='<div class="grid3"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>';
  else if(state==="error") body=errBox("Couldn't load the recipes");
  else if(state==="empty"||!list.length) body='<div class="card state"><h3>No recipe matches these filters</h3><p class="muted">Try fewer filters, or tell us the recipe you need.</p><div class="btnrow"><button class="btn line" type="button" data-clear>Clear filters</button><a class="btn line" href="#make">Make your own</a></div></div>';
  else body='<p class="count" role="status">'+list.length+' of '+R.length+' recipes</p><div class="grid3">'+list.map(card).join("")+'</div>';
  return '<div class="wrap"><div class="page-head"><span class="eyebrow">Recipe Library</span><h1>Pick the work you need to finish</h1><p class="muted" style="font-size:1.15rem">Each recipe is tested in the tool it names.</p></div>'+
   '<section style="padding-top:24px"><div class="card filters" aria-label="Filters">'+fg("role","Role",[["product","Product"],["project","Project"]])+fg("task","Task",tasks.map(t=>[t,t]))+fg("tool","Tool",Object.entries(TOOLS))+'</div>'+body+'</section></div>'+subscribe();
}

function prompt(r,t){if(r.prompts&&r.prompts[t])return r.prompts[t];return "You are helping a "+(r.role==="project"?"project":"product")+" manager write a "+r.out+".\n\nInputs below: "+r.inputs.join(", ").toLowerCase()+".\n\n1. List what is missing or unclear. Ask me up to 5 questions.\n2. After I answer, write the "+r.out+" with these sections: [YOUR SECTIONS].\n3. Mark every sentence you had to guess with (guess).\n4. Keep it under one page. Plain language."+(t==="rovo"?"\n\nUse the linked Jira issues as the source of truth.":"")+"\n\n--- INPUTS ---\n[paste here]"}

function recipeView(id){
  const r=byId(id); if(!r) return '<div class="wrap"><section><div class="card state"><h3>This recipe moved</h3><a class="btn" href="#recipes">Browse all recipes</a></div></section></div>';
  if(!tool||!r.tools.includes(tool)) tool=r.tools[0];
  const others=R.filter(x=>x.id!==r.id);
  const nxt=others.find(x=>x.task===r.task)||others[0];
  const rel=others.filter(x=>x!==nxt).filter(x=>x.role===r.role||x.role==="both").slice(0,3);
  return '<div class="wrap"><div class="page-head"><a href="#recipes" class="small" style="font-weight:600">&larr; All recipes</a><span class="eyebrow">'+r.task+' · '+roleLabel(r.role)+' · '+r.min+' min</span><h1>'+r.name+'</h1>'+(r.guest?'<span class="chip guest" style="align-self:flex-start">Guest recipe by '+(r.guestName||'[Guest PM name]')+'</span>':'')+'</div>'+
  '<section style="padding-top:24px;padding-bottom:24px"><div class="card build run" id="build" role="img" aria-label="'+r.inputs.join(", ")+' plus '+TOOLS[tool]+' make a '+r.out+'"><div class="ins">'+r.inputs.map((x,i)=>'<span class="brick '+IN_COL[i]+'">'+x+'</span>').join("")+'</div><span class="op" aria-hidden="true">+</span><span class="brick red tool">'+TOOLS[tool]+'</span><span class="op" aria-hidden="true">=</span><span class="brick yellow out">'+r.out+'</span></div><p style="margin-top:12px"><button class="btn line" type="button" id="rebuild">Build it again</button></p></section>'+
  '<section style="padding-top:24px"><div class="cols"><div style="display:flex;flex-direction:column;gap:22px;min-width:0">'+(WHAT[r.id]?'<div class="card whatis"><span class="eyebrow">First, what is it?</span><p>'+WHAT[r.id]+'</p></div>':'')+'<div style="display:flex;flex-direction:column;gap:12px"><h2>Pick your tool</h2><div class="tabs" role="tablist" aria-label="Tool">'+r.tools.map(t=>'<button class="tab" role="tab" type="button" data-tool="'+t+'" aria-selected="'+(t===tool)+'">'+TOOLS[t]+'</button>').join("")+'</div>'+(r.better?'<p class="note"><b>Better tool for part of this:</b> '+r.better+'</p>':'')+'</div>'+
   '<h2>Steps</h2><ol class="steps">'+r.steps.map(s=>'<li><span>'+s+'</span></li>').join("")+'</ol><p class="muted small">Last updated '+r.updated+' because of <a href="#drop-'+r.drop+'">Loot Drop #'+r.drop+'</a>.</p></div>'+
   '<aside class="side"><div class="card prompt"><div class="bar"><h3>Prompt for '+TOOLS[tool]+'</h3><button class="btn y" type="button" id="copy">Copy prompt</button></div><pre id="ptext">'+prompt(r,tool)+'</pre></div><p class="toast" id="toast" role="status" aria-live="polite"></p><div id="nudge"></div></aside></div></section>'+
  '<section style="padding-top:0"><div class="head"><h2>Keep building</h2></div><div style="margin-bottom:20px">'+next(nxt)+'</div><div class="grid3">'+rel.map(card).join("")+'</div></section></div>'+subscribe();
}

const TN=t=>TOOLS[t]||"Other tool";
const PRESETS=["Meeting notes","Jira ticket","Transcript","Customer quotes","Spreadsheet","Email thread"];
let mine=load("ba-mine",[]);
let draft=null;
const today=new Date().toISOString().slice(0,10);
function newDraft(){return{id:"r"+Date.now(),name:"",pieces:[],tool:"",out:"",steps:["",""],prompt:"",sent:false,credit:"",email:"",updated:""}}
function draftPrompt(d){const o=d.out||"[finished work]";return "You are helping me create a "+o+".\n\nMy inputs: "+(d.pieces.join(", ")||"[your pieces]")+".\n\n1. Ask me up to 5 questions about anything unclear.\n2. Then write the "+o+".\n3. Mark anything you had to guess with (guess).\n4. Keep it short and plain.\n\n--- INPUTS ---\n[paste here]"}
function eqHTML(d){
  const p=d.pieces.length?d.pieces.map((x,i)=>'<span class="brick '+IN_COL[i%3]+'">'+x+'</span>').join('<span class="plus">+</span>'):'<span class="ph">Your pieces</span>';
  const t=d.tool?'<span class="brick red">'+TN(d.tool)+'</span>':'<span class="ph">Tool</span>';
  const o=d.out?'<span class="brick yellow">'+d.out+'</span>':'<span class="ph">Finished work</span>';
  return p+'<span class="plus">+</span>'+t+'<span class="plus">=</span>'+o;
}
function piecesHTML(){const all=[...new Set(PRESETS.concat(draft.pieces))];return all.map((x,i)=>{const on=draft.pieces.includes(x);const idx=draft.pieces.indexOf(x);return '<button type="button" class="brick pbtn '+(on?IN_COL[idx%3]:IN_COL[i%3])+(PRESETS.includes(x)?'':' custom')+'" data-piece="'+x.replace(/"/g,"&quot;")+'" aria-pressed="'+on+'">'+x+'</button>'}).join("")}
function stepsHTML(){return draft.steps.map((s,i)=>'<li><label class="sr" for="b-step-'+i+'" style="position:absolute;left:-9999px">Step '+(i+1)+'</label><input class="field" id="b-step-'+i+'" data-si="'+i+'" value="'+s.replace(/"/g,"&quot;")+'" placeholder="'+(i===0?"e.g. Export last sprint\'s done tickets":"What happens next?")+'"><button type="button" class="iconbtn" data-rm="'+i+'" aria-label="Remove step '+(i+1)+'">&times;</button></li>').join("")}
const PAIN='<details class="card stuck"><summary>Can\'t build it? Tell us what\'s bugging you</summary><p class="muted" style="margin-bottom:16px">We read every one and reply by hand, often with a new recipe in a Loot Drop.</p><form id="pain" novalidate>'+
   '<fieldset><legend>Your role</legend><div class="opt"><label><input type="radio" name="role" id="r-prod" value="product">Product</label><label><input type="radio" name="role" id="r-proj" value="project">Project</label></div></fieldset>'+
   '<div><label class="lab" for="paintext">What\'s bugging you? (required)</label><textarea class="field" id="paintext" placeholder="Every Friday I spend 2 hours turning Jira into a status email..."></textarea></div>'+
   '<fieldset><legend>Tools you use</legend><div class="opt"><label><input type="checkbox" id="t-gpt">ChatGPT</label><label><input type="checkbox" id="t-cl">Claude</label><label><input type="checkbox" id="t-rv">Jira/Rovo</label><label><input type="checkbox" id="t-ot">Something else</label></div></fieldset>'+
   '<div><label class="lab" for="painmail">Email (optional)</label><input class="field" id="painmail" type="email" autocomplete="email" placeholder="So we can tell you when it\'s answered"><p class="hint" style="margin-top:6px">Only used to reply to this. Not added to the newsletter.</p></div>'+
   '<div class="btnrow"><button class="btn" type="submit">Send it</button></div><p class="msg" id="painmsg" role="status" aria-live="polite"></p></form></details>';

function makeView(id){
  const ex=id&&mine.find(m=>m.id===id);
  if(ex) draft=JSON.parse(JSON.stringify(ex));
  else if(!draft||draft.editing) draft=newDraft();
  if(prefillName&&!ex){const n=prefillName;draft.name=n.charAt(0).toUpperCase()+n.slice(1);draft.out=draft.name;prefillName=""}
  draft.editing=!!ex;
  return '<div class="wrap"><div class="page-head"><span class="eyebrow">Make your own recipe</span><h1>'+(ex?"Edit your recipe":"Snap your own recipe together")+'</h1><p class="muted" style="font-size:1.15rem">Pick your pieces, the tool and what you want out. Save it and reuse it next week.</p></div>'+
  '<section style="padding-top:24px"><div class="cols"><form class="card bform" id="builder" novalidate>'+
   '<div class="bstep"><span class="n">1 · Name it</span><label class="lab" for="b-name" style="margin:0">Recipe name</label><input class="field" id="b-name" value="'+draft.name.replace(/"/g,"&quot;")+'" placeholder="e.g. Release notes from merged tickets"></div>'+
   '<div class="bstep"><span class="n">2 · Your pieces</span><h3>What do you bring?</h3><p class="hint">Tap up to 4, or add your own.</p><div class="pieces" id="pieces">'+piecesHTML()+'</div><div class="addrow"><label for="b-piece" style="position:absolute;left:-9999px">Add your own piece</label><input class="field" id="b-piece" placeholder="Add your own, e.g. Roadmap slide"><button type="button" class="btn line" id="addPiece">Add piece</button></div></div>'+
   '<div class="bstep"><span class="n">3 · The tool</span><fieldset><legend>Which tool snaps them together?</legend><div class="opt">'+["chatgpt","claude","rovo","other"].map(t=>'<label><input type="radio" name="b-tool" id="bt-'+t+'" value="'+t+'"'+(draft.tool===t?" checked":"")+'>'+TN(t)+'</label>').join("")+'</div></fieldset></div>'+
   '<div class="bstep"><span class="n">4 · Finished work</span><label class="lab" for="b-out" style="margin:0">What comes out?</label><input class="field" id="b-out" value="'+draft.out.replace(/"/g,"&quot;")+'" placeholder="e.g. Release notes"></div>'+
   '<div class="bstep"><span class="n">5 · Steps</span><h3>How do you do it?</h3><ol class="steplist" id="steps">'+stepsHTML()+'</ol><div><button type="button" class="btn line" id="addStep">Add step</button></div></div>'+
   '<div class="bstep"><span class="n">6 · Prompt</span><label class="lab" for="b-prompt" style="margin:0">The prompt you paste in</label><textarea class="field" id="b-prompt" style="font-family:var(--f-mono);font-size:.85rem" placeholder="Write it, or let us draft one from your pieces.">'+draft.prompt+'</textarea><div><button type="button" class="btn line" id="draftPrompt">Draft it from my pieces</button></div></div>'+
  '</form>'+
  '<aside class="side"><div class="card preview"><span class="eyebrow">Live preview</span><h3 id="pv-name">'+(draft.name||"Untitled recipe")+'</h3><div class="eq" id="pv-eq">'+eqHTML(draft)+'</div>'+
   '<div class="sendbox"><label class="check"><input type="checkbox" id="b-send"'+(draft.sent?" checked disabled":"")+'><span>'+(draft.sent?"Already sent to us.":"Also send it to us. We test good ones and may feature them as a guest recipe, with your name.")+'</span></label>'+
   '<div id="sendfields" hidden><label class="lab" for="b-credit">Name to credit (optional)</label><input class="field" id="b-credit" placeholder="e.g. Ana, PM at a Skopje startup"><label class="lab" for="b-email" style="margin-top:8px">Email (optional)</label><input class="field" id="b-email" type="email" autocomplete="email" placeholder="So we can tell you if it\'s featured"></div></div>'+
   '<button class="btn y" type="submit" form="builder">Save recipe</button><p class="msg" id="bmsg" role="status" aria-live="polite"></p><p class="hint">Saved to your account. Free.</p></div></aside></div></section>'+
  '<section style="padding-top:0">'+PAIN+'</section></div>'+subscribe();
}

function mineView(){
  if(!user) return signinNeeded("Sign in to see your recipes");
  let body;
  if(state==="loading") body='<div class="grid3"><div class="skel"></div><div class="skel"></div></div>';
  else if(state==="error") body=errBox("Couldn't open your saved recipes");
  else if(state==="empty"||!mine.length) body='<div class="card bigstate"><div class="art" aria-hidden="true"><span class="brick blue">?</span><span class="brick green">?</span><span class="brick red">?</span><span class="brick yellow">Your recipe</span></div><h2>No recipes yet</h2><p class="muted">Snap your first one together. It takes about 3 minutes.</p><div class="btnrow"><a class="btn" href="#make">Make a recipe</a><button class="btn line" type="button" data-example>Add an example</button></div></div>';
  else body='<div class="grid3">'+mine.map(m=>'<div class="card mcard"><a class="rcard" href="#mine-'+m.id+'" style="color:inherit;text-decoration:none"><div class="mini" aria-hidden="true">'+m.pieces.slice(0,2).map((x,i)=>'<span class="brick '+IN_COL[i]+'">'+x+'</span>').join('<span class="plus">+</span>')+'<span class="plus">=</span><span class="brick yellow">'+m.out+'</span></div><h3>'+m.name+'</h3><div class="meta"><span class="chip tool">'+TN(m.tool)+'</span><span class="chip">Updated '+m.updated+'</span>'+(m.sent?'<span class="chip guest">Sent to us</span>':'')+'</div></a><div class="mineactions"><a class="btn line" href="#make-'+m.id+'">Edit</a><button class="btn line" type="button" data-del="'+m.id+'">Delete</button></div></div>').join("")+'</div>';
  return '<div class="wrap"><div class="page-head"><span class="eyebrow">My recipes</span><h1>Your own recipes</h1><p class="muted" style="font-size:1.15rem">Saved to your account. Open them on any device.</p><div class="btnrow"><a class="btn" href="#make">Make a new recipe</a></div></div><section style="padding-top:24px">'+body+'</section></div>'+subscribe();
}

function mineRecipeView(id){
  if(!user) return signinNeeded("Sign in to open your recipe");
  const m=mine.find(x=>x.id===id);
  if(!m) return '<div class="wrap"><section><div class="card state"><h3>We can\'t find this recipe</h3><p class="muted">It may have been deleted.</p><a class="btn" href="#mine">Go to My recipes</a></div></section></div>';
  const steps=m.steps.filter(s=>s.trim());
  return '<div class="wrap"><div class="page-head"><a href="#mine" class="small" style="font-weight:600">&larr; My recipes</a><span class="chip guest" style="align-self:flex-start">Your recipe'+(m.sent?' · sent to us':'')+'</span><h1>'+m.name+'</h1></div>'+
  '<section style="padding-top:24px;padding-bottom:24px"><div class="card build run" role="img" aria-label="'+m.pieces.join(", ")+' plus '+TN(m.tool)+' make '+m.out+'"><div class="ins">'+m.pieces.map((x,i)=>'<span class="brick '+IN_COL[i%3]+'">'+x+'</span>').join("")+'</div><span class="op" aria-hidden="true">+</span><span class="brick red tool">'+TN(m.tool)+'</span><span class="op" aria-hidden="true">=</span><span class="brick yellow out">'+m.out+'</span></div></section>'+
  '<section style="padding-top:24px"><div class="cols"><div style="display:flex;flex-direction:column;gap:22px;min-width:0"><h2>Steps</h2>'+(steps.length?'<ol class="steps">'+steps.map(s=>'<li><span>'+s+'</span></li>').join("")+'</ol>':'<p class="muted">No steps yet. <a href="#make-'+m.id+'">Add some</a>.</p>')+
   '<div class="btnrow"><a class="btn line" href="#make-'+m.id+'">Edit</a>'+(m.sent?'':'<button class="btn" type="button" data-send="'+m.id+'">Send to us</button>')+'</div><p class="msg" id="sendmsg" role="status" aria-live="polite"></p></div>'+
   '<aside class="side"><div class="card prompt"><div class="bar"><h3>Your prompt</h3><button class="btn y" type="button" id="copy" data-tn="'+TN(m.tool)+'">Copy prompt</button></div><pre id="ptext">'+(m.prompt||draftPrompt(m))+'</pre></div><p class="toast" id="toast" role="status" aria-live="polite"></p></aside></div></section>'+
  '<section style="padding-top:0"><div class="head"><h2>Or try a tested recipe</h2></div><div class="grid3">'+R.slice(0,3).map(card).join("")+'</div></section></div>'+subscribe();
}

function sentView(){
  return '<div class="wrap"><section class="fullband"><div class="card bigstate"><div class="art" aria-hidden="true"><span class="brick blue">Pieces</span><span class="brick red">Tool</span><span class="brick yellow">Sent</span></div><h1>Your recipe is on its way</h1><p class="muted" style="font-size:1.1rem">We read every recipe. If it\'s a good fit, we test it and may feature it as a guest recipe in a Loot Drop, with your name. If you left an email, we\'ll write back.</p><div class="btnrow"><a class="btn" href="#mine">My recipes</a><a class="btn line" href="#recipes">Browse tested recipes</a></div></div></section></div>'+subscribe();
}

let user=load("ba-user",null), pendingSave=null, authTab="create";
function setUser(u){user=u;save("ba-user",u);paintHeader();const us=$("#userSel");if(us)us.value=u?"in":"out"}
function paintHeader(){const a=$("#acct");if(!a)return;if(user){a.href="#account";a.textContent=user.name?user.name[0].toUpperCase():"Me";a.setAttribute("aria-label","Your account");a.className="avatar"}else{a.href="#signin";a.textContent="Sign in";a.removeAttribute("aria-label");a.className="signin"}}

function authView(){
  const c=authTab==="create";
  return '<div class="wrap"><section class="fullband"><div class="authwrap"><div class="card bform"><div class="art" aria-hidden="true" style="display:flex;gap:8px;align-items:flex-end"><span class="brick blue">Your</span><span class="brick red">recipes</span><span class="brick yellow">everywhere</span></div>'+
  '<h1 style="font-size:2rem">'+(pendingSave?"Sign in to save your recipe":(c?"Create your account":"Welcome back"))+'</h1><p class="muted">'+(pendingSave?"Your recipe is waiting. We\'ll save it as soon as you\'re in.":"Save your own recipes and open them on any device. Free.")+'</p>'+
  '<div class="tabs" role="tablist" aria-label="Account"><button class="tab" role="tab" type="button" data-auth="create" aria-selected="'+c+'">Create account</button><button class="tab" role="tab" type="button" data-auth="signin" aria-selected="'+!c+'">Sign in</button></div>'+
  '<button class="btn line" type="button" id="google">Continue with Google</button><p class="hint" style="text-align:center">or with email</p>'+
  '<form id="authf" novalidate>'+(c?'<div><label class="lab" for="a-name">Your name</label><input class="field" id="a-name" autocomplete="name" placeholder="Ana Petrovska"></div>':'')+
  '<div><label class="lab" for="a-email">Email</label><input class="field" id="a-email" type="email" autocomplete="email" placeholder="you@company.com"></div>'+
  '<div><label class="lab" for="a-pass">Password</label><input class="field" id="a-pass" type="password" autocomplete="'+(c?"new-password":"current-password")+'" placeholder="'+(c?"At least 8 characters":"")+'"></div>'+
  (c?'<label class="check"><input type="checkbox" id="a-news"><span>Also send me the Loot Drop every Monday.</span></label><p class="hint">By creating an account you agree to the <a href="#account">Terms</a> and <a href="#account">Privacy policy</a>. You can delete your account any time.</p>':'<p><a href="#reset" style="font-weight:600">Forgot password?</a></p>')+
  '<button class="btn y" type="submit">'+(c?"Create account":"Sign in")+'</button><p class="msg" id="amsg" role="status" aria-live="polite"></p><p class="hint">Mockup: "taken@x.com" is already registered, password "wrong" fails, State Error fails the request.</p></form></div></div></section></div>';
}
function resetView(){return '<div class="wrap"><section class="fullband"><div class="authwrap"><div class="card bform"><h1 style="font-size:2rem">Reset your password</h1><p class="muted">We\'ll email you a link to set a new one.</p><form id="resetf" novalidate><div><label class="lab" for="rs-email">Email</label><input class="field" id="rs-email" type="email" autocomplete="email" placeholder="you@company.com"></div><button class="btn y" type="submit">Send reset link</button><p class="msg" id="rsmsg" role="status" aria-live="polite"></p></form><a href="#signin" class="small">Back to sign in</a></div></div></section></div>'}
function accountView(){
  if(!user) return signinNeeded("Sign in to see your account");
  return '<div class="wrap"><div class="page-head"><span class="eyebrow">Your account</span><h1>Hi, '+(user.name||"there")+'</h1></div><section style="padding-top:24px"><div class="cols"><div style="display:flex;flex-direction:column;gap:20px;min-width:0">'+
  '<form class="card bform" id="acctf" novalidate><h2 style="font-size:1.4rem">Profile</h2><div><label class="lab" for="ac-name">Name</label><input class="field" id="ac-name" value="'+(user.name||"").replace(/"/g,"&quot;")+'"></div><div><label class="lab" for="ac-email">Email</label><input class="field" id="ac-email" type="email" value="'+user.email+'"></div>'+
  '<fieldset><legend>Your role</legend><div class="opt"><label><input type="radio" name="ac-role" id="ac-prod" checked>Product</label><label><input type="radio" name="ac-role" id="ac-proj">Project</label></div></fieldset>'+
  '<label class="check"><input type="checkbox" id="ac-news"'+(user.news?" checked":"")+'><span>Send me the Loot Drop every Monday</span></label><button class="btn" type="submit">Save changes</button><p class="msg" id="acmsg" role="status" aria-live="polite"></p></form>'+
  '<div class="card bform"><h2 style="font-size:1.4rem">Your data</h2><p class="muted">Download everything we store about you, or delete your account and all your recipes.</p><div class="btnrow"><button class="btn line" type="button" id="exportData">Request my data</button><button class="btn line" type="button" id="delAcct">Delete account</button></div><p class="msg" id="datamsg" role="status" aria-live="polite"></p></div></div>'+
  '<aside class="side"><a class="card next" href="#mine"><span class="eyebrow">Your recipes</span><h3>'+mine.length+' saved</h3><span class="muted small">Open My recipes</span></a><button class="btn line" type="button" id="signOut">Sign out</button></aside></div></section></div>';
}
function signinNeeded(t){return '<div class="wrap"><section class="fullband"><div class="card bigstate"><div class="art" aria-hidden="true"><span class="brick blue">?</span><span class="brick green">?</span><span class="brick yellow">Your recipes</span></div><h1 style="font-size:2rem">'+t+'</h1><p class="muted">An account keeps your own recipes on every device. Free.</p><div class="btnrow"><a class="btn y" href="#signin" data-authgo="create">Create account</a><a class="btn line" href="#signin" data-authgo="signin">Sign in</a></div></div></section></div>'+subscribe()}

function saveDraft(){draft.updated=today;const i=mine.findIndex(m=>m.id===draft.id);const copy=JSON.parse(JSON.stringify(draft));delete copy.editing;if(i>=0)mine[i]=copy;else mine.unshift(copy);save("ba-mine",mine)}
function finishSave(send){
  if(send){if(state==="error"){saveDraft();location.hash="#mine-"+draft.id;setTimeout(()=>{const m=$("#sendmsg");if(m){m.className="msg bad";m.textContent="Saved to your account, but sending to us failed. Try Send to us again."}},50);return}
    draft.sent=true;draft.credit=($("#b-credit")||{}).value||"";}
  saveDraft();const id=draft.id;draft=null;location.hash=send?"#sent":"#mine-"+id;
}
function wireBuilder(h){
  const f=$("#builder");if(!f)return;
  const pv=()=>{$("#pv-name").textContent=draft.name||"Untitled recipe";$("#pv-eq").innerHTML=eqHTML(draft)};
  const rp=()=>{$("#pieces").innerHTML=piecesHTML();wp();pv()};
  const wp=()=>document.querySelectorAll("[data-piece]").forEach(b=>b.onclick=()=>{const x=b.dataset.piece,i=draft.pieces.indexOf(x);const m=$("#bmsg");
    if(i>=0)draft.pieces.splice(i,1);else{if(draft.pieces.length>=4){m.className="msg bad";m.textContent="Four pieces max. Remove one first.";return}draft.pieces.push(x)}m.textContent="";rp()});
  wp();
  $("#b-name").oninput=e=>{draft.name=e.target.value;pv()};
  $("#b-out").oninput=e=>{draft.out=e.target.value;pv()};
  $("#b-prompt").oninput=e=>{draft.prompt=e.target.value};
  document.querySelectorAll('[name="b-tool"]').forEach(r=>r.onchange=()=>{draft.tool=r.value;pv()});
  $("#addPiece").onclick=()=>{const i=$("#b-piece"),v=i.value.trim();if(!v)return;if(draft.pieces.length>=4){$("#bmsg").className="msg bad";$("#bmsg").textContent="Four pieces max. Remove one first.";return}if(!draft.pieces.includes(v))draft.pieces.push(v);i.value="";rp()};
  $("#b-piece").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("#addPiece").click()}};
  const ws=()=>{document.querySelectorAll("[data-si]").forEach(i=>i.oninput=()=>{draft.steps[+i.dataset.si]=i.value});document.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{draft.steps.splice(+b.dataset.rm,1);if(!draft.steps.length)draft.steps=[""];$("#steps").innerHTML=stepsHTML();ws()})};
  ws();
  $("#addStep").onclick=()=>{draft.steps.push("");$("#steps").innerHTML=stepsHTML();ws();const l=document.querySelectorAll("[data-si]");l[l.length-1].focus()};
  $("#draftPrompt").onclick=()=>{draft.prompt=draftPrompt(draft);$("#b-prompt").value=draft.prompt;$("#bmsg").className="msg ok";$("#bmsg").textContent="Prompt drafted. Edit it to fit how you work."};
  const sc=$("#b-send");if(sc)sc.onchange=()=>{$("#sendfields").hidden=!sc.checked};
  const sb=f.ownerDocument.querySelector('button[form="builder"]');if(sb&&!user)sb.textContent="Sign in to save";
  f.onsubmit=e=>{e.preventDefault();const m=$("#bmsg");const miss=[];
    if(!draft.name.trim())miss.push("a name");if(!draft.pieces.length)miss.push("at least one piece");if(!draft.tool)miss.push("a tool");if(!draft.out.trim())miss.push("the finished work");
    if(miss.length){m.className="msg bad";m.textContent="Add "+miss.join(", ")+" to save.";return}
    const send=!!(sc&&sc.checked&&!sc.disabled);
    if(!user){pendingSave={send};authTab="create";location.hash="#signin";return}
    finishSave(send)};
}
function wireMine(){
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(!b.dataset.armed){b.dataset.armed="1";b.textContent="Yes, delete";b.classList.add("danger");b.classList.remove("line");return}mine=mine.filter(m=>m.id!==b.dataset.del);save("ba-mine",mine);route()});
  document.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>{const ex={id:"rex"+Date.now(),name:"Release notes from merged tickets",pieces:["Jira ticket","Spreadsheet"],tool:"claude",out:"Release notes",steps:["Export last sprint's done tickets to a spreadsheet.","Paste it into Claude with the prompt.","Ask for a customer-friendly version and an internal one."],prompt:"",sent:false,updated:today};ex.prompt=draftPrompt(ex);mine.unshift(ex);save("ba-mine",mine);if(state==="empty"){state="normal";$("#stateSel").value="normal"}route()});
  document.querySelectorAll("[data-send]").forEach(b=>b.onclick=()=>{const m=mine.find(x=>x.id===b.dataset.send);if(state==="error"){const s=$("#sendmsg");s.className="msg bad";s.textContent="Couldn't send right now. Your recipe is still saved, so try again.";return}m.sent=true;save("ba-mine",mine);location.hash="#sent"});
}
function wireAuth(){
  document.querySelectorAll("[data-authgo]").forEach(a=>a.addEventListener("click",()=>{authTab=a.dataset.authgo}));
  document.querySelectorAll("[data-auth]").forEach(b=>b.onclick=()=>{authTab=b.dataset.auth;route()});
  const g=$("#google");if(g)g.onclick=()=>signedIn({name:"Ana",email:"ana@example.com",news:false});
  const f=$("#authf");if(f)f.onsubmit=e=>{e.preventDefault();const m=$("#amsg"),em=$("#a-email").value.trim(),pw=$("#a-pass").value;
    if(!/^\S+@\S+\.\S+$/.test(em)){m.className="msg bad";m.textContent="That email doesn't look right.";$("#a-email").focus();return}
    if(authTab==="create"&&pw.length<8){m.className="msg bad";m.textContent="Use at least 8 characters for your password.";$("#a-pass").focus();return}
    if(state==="error"){m.className="msg bad";m.textContent="Couldn't reach our server. Try again in a minute.";return}
    if(authTab==="create"&&em.startsWith("taken@")){m.className="msg bad";m.innerHTML='That email already has an account. <a href="#signin" data-auth-switch>Sign in instead</a>.';const s=m.querySelector("[data-auth-switch]");s.onclick=ev=>{ev.preventDefault();authTab="signin";route()};return}
    if(authTab==="signin"&&pw==="wrong"){m.className="msg bad";m.textContent="Email or password is wrong. Try again or reset your password.";return}
    signedIn({name:(($("#a-name")||{}).value||em.split("@")[0]),email:em,news:!!(($("#a-news")||{}).checked)})};
  const r=$("#resetf");if(r)r.onsubmit=e=>{e.preventDefault();const m=$("#rsmsg"),v=$("#rs-email").value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){m.className="msg bad";m.textContent="That email doesn't look right.";return}m.className="msg ok";m.textContent="If there's an account for "+v+", a reset link is on its way."};
}
function signedIn(u){setUser(u);if(pendingSave&&draft){const s=pendingSave.send;pendingSave=null;finishSave(s)}else location.hash="#mine"}
function wireAccount(){
  const so=$("#signOut");if(so)so.onclick=()=>{setUser(null);location.hash="#feed"};
  const af=$("#acctf");if(af)af.onsubmit=e=>{e.preventDefault();user.name=$("#ac-name").value;user.email=$("#ac-email").value;user.news=$("#ac-news").checked;setUser(user);const m=$("#acmsg");m.className="msg ok";m.textContent="Saved."};
  const ex=$("#exportData");if(ex)ex.onclick=()=>{const m=$("#datamsg");m.className="msg ok";m.textContent="We'll email your data to "+user.email+" within 30 days."};
  const d=$("#delAcct");if(d)d.onclick=()=>{if(!d.dataset.armed){d.dataset.armed="1";d.textContent="Yes, delete my account and recipes";d.classList.add("danger");d.classList.remove("line");return}mine=[];save("ba-mine",mine);setUser(null);location.hash="#feed"};
}

const SUGGEST=["RACI matrix","status report","retro","OKR","release notes","risk register"];
const qToSlug=q=>q.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const slugToQ=s=>s.replace(/-/g," ");
let prefillName="";
function searchForm(id,val,big){return '<form class="searchf'+(big?' big':'')+'" role="search" data-search novalidate><label for="'+id+'" class="sr">Search recipes and news</label><svg class="sicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input class="field" id="'+id+'" type="search" autocomplete="off" value="'+(val||"").replace(/"/g,"&quot;")+'" placeholder="What do you need to make? e.g. RACI matrix, retro, OKRs"><button class="btn" type="submit">Search</button></form>'}
function searchSection(){return '<section class="searchsec"><div class="wrap"><div class="searchcard card"><h2>Search what you need</h2><p class="muted">Recipes, news and tool changes in one place.</p>'+searchForm("homeq","",true)+'<div class="sugg"><span class="muted small">Popular:</span>'+SUGGEST.map(s=>'<a class="fchip" href="#search-'+qToSlug(s)+'">'+s+'</a>').join("")+'</div></div></div></section>'}
function matches(q,text){const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>1);if(!words.length)return false;const t=text.toLowerCase();return words.every(w=>t.includes(w))}
function searchView(slug){
  const q=slugToQ(slug||"");
  const head='<div class="wrap"><div class="page-head"><span class="eyebrow">Search</span><h1>'+(q?'Results for “'+q+'”':'Search')+'</h1>'+searchForm("pageq",q,true)+'</div>';
  if(!q) return head+'<section><div class="card state"><h3>Type what you need to make</h3><div class="sugg">'+SUGGEST.map(s=>'<a class="fchip" href="#search-'+qToSlug(s)+'">'+s+'</a>').join("")+'</div></div></section></div>'+subscribe();
  if(state==="loading") return head+'<section><div class="grid3"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div></section></div>'+subscribe();
  if(state==="error") return head+'<section>'+errBox("Search isn\'t working right now")+'</section></div>'+subscribe();
  const recs=R.filter(r=>matches(q,[r.name,r.task,r.out,r.inputs.join(" "),WHAT[r.id]||"",r.tools.map(t=>TOOLS[t]).join(" ")].join(" ")));
  const recIds=recs.map(r=>r.id);
  const gl=NEWS.global.filter(n=>matches(q,n.h+" "+n.why)).map(n=>({...n,region:"Global"}));
  const mk=NEWS.mk.filter(n=>matches(q,n.h+" "+n.why+" "+n.type+" "+n.where)||(n.rec&&recIds.includes(n.rec))).map(n=>({...n,region:"North Macedonia"}));
  const fn=DROP.items.filter(it=>matches(q,it.h+" "+it.why)||recIds.includes(it.rec));
  const myAll=user?mine.filter(m=>matches(q,[m.name,m.out,m.pieces.join(" "),m.steps.join(" ")].join(" "))):[];
  const total=recs.length+gl.length+mk.length+fn.length+myAll.length;
  const jump='<nav class="jumps" aria-label="Result sections"><a href="#search-'+slug+'" data-jump="r-recipes">Recipes <span class="cnt">'+recs.length+'</span></a><a href="#search-'+slug+'" data-jump="r-news">News <span class="cnt">'+(gl.length+mk.length)+'</span></a><a href="#search-'+slug+'" data-jump="r-news">Functionalities <span class="cnt">'+fn.length+'</span></a><a href="#search-'+slug+'" data-jump="r-mine">Your recipes <span class="cnt">'+(user?myAll.length:"–")+'</span></a></nav>';
  const make=(t)=>'<div class="card makeoffer"><div class="art" aria-hidden="true"><span class="brick blue">Your pieces</span><span class="plus">+</span><span class="brick red">AI</span><span class="plus">=</span><span class="brick yellow">'+q+'</span></div><h3>'+t+'</h3><p class="muted">Snap your own recipe together in about 3 minutes. We\'ll start it with “'+q+'” filled in.</p><div class="btnrow"><button class="btn" type="button" data-makefrom="'+q.replace(/"/g,"&quot;")+'">Make a recipe for “'+q+'”</button></div></div>';
  const recSec='<section id="r-recipes" class="rsec"><div class="rhead"><h2>Recipes</h2><span class="muted">'+recs.length+' tested '+(recs.length===1?'recipe':'recipes')+'</span></div>'+(recs.length?'<div class="grid3">'+recs.map(card).join("")+'</div>':'<div class="card state"><h3>No tested recipe for “'+q+'” yet</h3><p class="muted">Try a broader word, browse the library, or make your own below.</p><a class="btn line" href="#recipes">Browse all recipes</a></div>')+'</section>';
  const newsItem=n=>'<article class="card item"><div class="meta"><span class="chip">'+n.region+'</span>'+(n.type?'<span class="chip">'+n.type+'</span>':'')+'</div><h3>'+n.h+'</h3><p class="muted">'+n.why+'</p><div class="links2"><a href="#drop-1">Open in Loot Drops</a></div></article>';
  const fnItem=it=>{const r=byId(it.rec);return '<article class="card item"><div class="meta"><span class="chip">'+(CATS.find(c=>c[0]===it.cat)||[,""])[1]+'</span></div><h3>'+it.h+'</h3><p class="muted">'+it.why+'</p><div class="links2"><a href="#recipe-'+r.id+'">Recipe: '+r.name+'</a></div></article>'};
  const emptyCol=t=>'<div class="card state small"><p class="muted">'+t+'</p><a href="#drop-1">See all news</a></div>';
  const newsSec='<section id="r-news" class="rsec"><div class="rhead"><h2>News and functionalities</h2><span class="muted">From the Loot Drops</span></div><div class="newscols"><div class="block"><div class="bhead"><span class="brick blue catb" aria-hidden="true">1</span><h3>News</h3></div><div class="items">'+([...gl,...mk].map(newsItem).join("")||emptyCol("No news about “"+q+"” yet."))+'</div></div><div class="block"><div class="bhead"><span class="brick yellow catb" aria-hidden="true">2</span><h3>Functionalities</h3></div><div class="items">'+(fn.map(fnItem).join("")||emptyCol("No tool changes about “"+q+"” yet."))+'</div></div></div></section>';
  let mineSec;
  if(!user) mineSec='<div class="card state"><h3>Sign in to search your saved recipes</h3><p class="muted">Your own recipes show up here when they match.</p><div class="btnrow"><a class="btn line" href="#signin" data-authgo="signin">Sign in</a></div></div>'+make("Or make your own recipe for “"+q+"”");
  else if(myAll.length) mineSec='<div class="grid3">'+myAll.map(m=>'<a class="card rcard" href="#mine-'+m.id+'"><div class="mini" aria-hidden="true">'+m.pieces.slice(0,2).map((x,i)=>'<span class="brick '+IN_COL[i]+'">'+x+'</span>').join('<span class="plus">+</span>')+'<span class="plus">=</span><span class="brick yellow">'+m.out+'</span></div><h3>'+m.name+'</h3><div class="meta"><span class="chip tool">'+TN(m.tool)+'</span><span class="chip guest">Your recipe</span></div></a>').join("")+'</div>';
  else mineSec=make("You don\'t have a recipe for “"+q+"” yet");
  const mineWrap='<section id="r-mine" class="rsec"><div class="rhead"><h2>Your recipes</h2><span class="muted">'+(user?'Saved to your account':'Not signed in')+'</span></div>'+mineSec+'</section>';
  return head+'<p class="count" role="status" style="margin-top:20px">'+total+' '+(total===1?'result':'results')+'</p>'+jump+recSec+newsSec+mineWrap+'</div>'+subscribe();
}
function wireSearch(){
  document.querySelectorAll("[data-search]").forEach(f=>f.onsubmit=e=>{e.preventDefault();const v=f.querySelector("input").value.trim();if(!v){f.querySelector("input").focus();return}location.hash="#search-"+qToSlug(v)});
  document.querySelectorAll("[data-jump]").forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.dataset.jump);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})});
  document.querySelectorAll("[data-makefrom]").forEach(b=>b.onclick=()=>{prefillName=b.dataset.makefrom;draft=null;location.hash="#make"});
}

function route(){
  const h=(location.hash||"#feed").slice(1);
  if(h==="subscribe"){closeMenu();const s=document.getElementById("subscribe");if(s){s.scrollIntoView({behavior:"smooth"});return}}
  let key="feed",html;
  if(h.startsWith("recipe-")){key="recipe";html=recipeView(h.slice(7))}
  else if(h==="recipes"){key="recipes";html=libraryView()}
  else if(h.startsWith("drop-")){key="drop";html=dropView()}
  else if(h==="make"||h==="bugging"){key="make";html=makeView()}
  else if(h.startsWith("make-")){key="make";html=makeView(h.slice(5))}
  else if(h==="mine"){key="mine";html=mineView()}
  else if(h.startsWith("mine-")){key="mine";html=mineRecipeView(h.slice(5))}
  else if(h==="sent"){key="sent";html=sentView()}
  else if(h==="search"||h.startsWith("search-")){key="search";html=searchView(h.slice(7))}
  else if(h==="signin"){key="signin";html=authView()}
  else if(h==="reset"){key="signin";html=resetView()}
  else if(h==="account"){key="account";html=accountView()}
  else html=feedView();
  $("#view").innerHTML=html;
  document.querySelectorAll("[data-n],[data-m]").forEach(a=>{const k=a.dataset.n||a.dataset.m;if(k===key)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(window._lastHash!==h){window.scrollTo(0,0);window._lastHash=h}
  closeMenu(true);wire(h);
}

const menu=$("#menu"),mo=$("#menuOpen");
function openMenu(){$("#tried").textContent="You've tried "+tried.length+" of "+R.length+" recipes on this device.";menu.hidden=false;menu.classList.remove("open");void menu.offsetWidth;menu.classList.add("open");mo.setAttribute("aria-expanded","true");$("#menuClose").focus()}
function closeMenu(silent){if(menu.hidden)return;menu.hidden=true;menu.classList.remove("open");mo.setAttribute("aria-expanded","false");if(!silent)mo.focus()}
mo.onclick=openMenu;$("#menuClose").onclick=()=>closeMenu();
menu.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
menu.querySelectorAll(".pile a").forEach(a=>a.addEventListener("click",()=>{if(a.getAttribute("href")===location.hash)closeMenu(true)}));

function wire(h){
  document.querySelectorAll("[data-retry]").forEach(b=>b.onclick=()=>{$("#stateSel").value="normal";state="normal";route()});
  document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const k=b.dataset.f,v=b.dataset.v;filt[k]=filt[k]===v?null:v;route()});
  document.querySelectorAll("[data-clear]").forEach(b=>b.onclick=()=>{filt={role:null,task:null,tool:null};if(state==="empty"){state="normal";$("#stateSel").value="normal"}route()});
  document.querySelectorAll("[data-news]").forEach(b=>b.onclick=()=>{newsTab=b.dataset.news;route()});
  document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{dropCat=b.dataset.cat||null;route()});
  document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{tool=b.dataset.tool;route()});
  const rb=$("#rebuild");if(rb)rb.onclick=()=>{const c=$("#build");c.classList.remove("run");void c.offsetWidth;c.classList.add("run")};
  const cp=$("#copy");if(cp)cp.onclick=()=>{
    const txt=$("#ptext").textContent,id=h.slice(7),tn=cp.dataset.tn||TOOLS[tool],lib=h.startsWith("recipe-");
    const done=()=>{$("#toast").textContent="Copied. Paste it into "+tn+" with your pieces.";if(!lib)return;if(!tried.includes(id)){tried.push(id);save("ba-tried",tried)}
      const n=$("#nudge");if(n&&!n.innerHTML){n.innerHTML='<div class="card subnudge"><h3>Want the next recipe on Monday?</h3><form class="subf" novalidate><label class="lab" for="nudge-email">Email</label><input class="field" id="nudge-email" type="email" autocomplete="email" placeholder="you@company.com"><button class="btn y" type="submit">Subscribe</button><p class="msg" role="status" aria-live="polite"></p><p class="hint">Unsubscribe in one click.</p></form></div>';wireSub()}};
    const sel=()=>{const rg=document.createRange();rg.selectNodeContents($("#ptext"));const s=getSelection();s.removeAllRanges();s.addRange(rg);$("#toast").textContent="Prompt selected. Press Ctrl+C or Cmd+C to copy."};
    try{navigator.clipboard.writeText(txt).then(done,sel)}catch(e){sel()}
  };
  const pf=$("#pain");if(pf)pf.onsubmit=e=>{e.preventDefault();const m=$("#painmsg"),t=$("#paintext"),em=$("#painmail");
    if(!t.value.trim()){m.className="msg bad";m.textContent="Tell us what's bugging you first. It's the only required field.";t.focus();return}
    if(em.value&&!/^\S+@\S+\.\S+$/.test(em.value)){m.className="msg bad";m.textContent="That email doesn't look right. Fix it or leave it empty.";em.focus();return}
    if(state==="error"){m.className="msg bad";m.textContent="Couldn't send. Your text is still here, so try again in a minute.";return}
    m.className="msg ok";m.textContent="Got it. We read every one and reply by hand, maybe in a coming Loot Drop.";t.value=""};
  wireBuilder(h);wireMine();wireSearch();wireAuth();wireAccount();
  wireSub();
}
function wireSub(){
  document.querySelectorAll(".subf").forEach(f=>f.onsubmit=e=>{e.preventDefault();const i=f.querySelector("input"),m=f.querySelector(".msg"),v=i.value.trim();
    if(!/^\S+@\S+\.\S+$/.test(v)){m.className="msg bad";m.textContent="That email doesn't look right. Check it and try again.";i.focus();return}
    if(v.startsWith("taken@")){m.className="msg ok";m.textContent="You're already subscribed. See you Monday.";return}
    if(v.startsWith("fail@")||state==="error"){m.className="msg bad";m.textContent="Couldn't subscribe right now. Your email is still here, so try again.";return}
    m.className="msg ok";m.textContent="You're in. Loot Drop #"+(DROP.n+1)+" lands Monday.";i.value=""});
}
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
function curTheme(){const t=document.documentElement.getAttribute("data-theme");if(t)return t;try{return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){return "light"}}
function paintTheme(){const d=curTheme()==="dark";["#themeBtn","#themeBtn2"].forEach(id=>{const b=$(id);if(!b)return;b.innerHTML=d?SUN:MOON;b.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode");b.title=d?"Light mode":"Dark mode"})}
function setTheme(t){document.documentElement.setAttribute("data-theme",t);save("ba-theme",t);paintTheme()}
(function(){const t=load("ba-theme",null);if(t)document.documentElement.setAttribute("data-theme",t);paintTheme();try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",paintTheme)}catch(e){}})();
["#themeBtn","#themeBtn2"].forEach(id=>{const b=$(id);if(b)b.onclick=()=>setTheme(curTheme()==="dark"?"light":"dark")});
$("#userSel").onchange=e=>{setUser(e.target.value==="in"?{name:"Ana",email:"ana@example.com",news:true}:null);route()};
paintHeader();if(user)$("#userSel").value="in";
$("#stateSel").onchange=e=>{state=e.target.value;route()};
window.addEventListener("hashchange",route);
route();
})();
