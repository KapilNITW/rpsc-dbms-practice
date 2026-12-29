"use strict";
const Q=window.QUESTIONS;
const key="dbms-pyq-set2-v1-71";
const $=id=>document.getElementById(id);
let attempts={},draft={},position=0,mode="one",gridOpen=false,toastTimer,removedCurrent=false;
function readState(){try{const s=JSON.parse(localStorage.getItem(key)||"{}");if(s && typeof s==="object" && !Array.isArray(s))attempts=s;}catch{}}
function save(){try{localStorage.setItem(key,JSON.stringify(attempts));}catch{}}
function normalizeNumeric(x){return String(x).trim().replace(/,/g,"")}
function isCorrect(q,ans){
 if(q.type==="MSQ"){return Array.isArray(ans)&&ans.length===q.answer.length&&[...ans].sort((a,b)=>a-b).every((x,i)=>x===[...q.answer].sort((a,b)=>a-b)[i]);}
 if(q.type==="NAT"){let x=normalizeNumeric(ans),y=normalizeNumeric(q.answer);return x!==""&&Number.isFinite(Number(x))&&Number(x)===Number(y);}
 return ans===q.answer;
}
function elem(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function letter(i){return String.fromCharCode(65+i);}
function validRecord(q){const a=attempts[q.id];return a && typeof a.correct==="boolean" ? a : null}
function filtered(){
 const t=$("topic").value,g=$("group").value,s=$("status").value;
 return Q.filter(q=>(!t||q.topic===t)&&(!g||q.group===g)&&(s==="all"||s==="unanswered"&&!validRecord(q)||s==="wrong"&&validRecord(q)?.correct===false||s==="correct"&&validRecord(q)?.correct===true));
}
function metrics(){const done=Q.filter(q=>validRecord(q));let right=done.filter(q=>validRecord(q).correct).length;
 $("attempted").textContent=done.length+"/"+Q.length;$("correct").textContent=right;$("incorrect").textContent=done.length-right;$("accuracy").textContent=done.length?Math.round(right/done.length*100)+"%":"–";
 $("bar").style.width=(100*done.length/Q.length)+"%";document.querySelector(".progress").setAttribute("aria-valuenow",done.length);
}
function toast(t){let e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove("show"),1800);}
function submit(q,a){
 if(validRecord(q))return;
 if(q.type==="MSQ"&&(!Array.isArray(a)||!a.length)){toast("Select at least one option.");return}
 if(q.type==="NAT"&&(normalizeNumeric(a)===""||!Number.isFinite(Number(normalizeNumeric(a))))){toast("Enter a number first.");return}
 attempts[q.id]={response:a,correct:isCorrect(q,a),time:Date.now()};delete draft[q.id];save();if(!attempts[q.id].correct)window.DBMSWrong?.record(q,"Set 2 PYQ · "+q.exam,"set2",a,"run:"+attempts[q.id].time);metrics();
 // Preserve the just-marked card for immediate feedback even when selected status filter would remove it.
 const old=$("card-"+q.id);
 if(old){old.replaceWith(makeCard(q));}
 const remaining=filtered();removedCurrent=!remaining.some(x=>x.id===q.id);updateNavigator(remaining,q.id);
 if(mode==="one"&&removedCurrent&&remaining.length){$("next").disabled=false;$("nextBottom").disabled=false;$("gridToggle").textContent="Answer checked · "+remaining.length+" remaining";}
 document.querySelector("#card-"+q.id+" .feedback")?.scrollIntoView({block:"nearest",behavior:"smooth"});
}
function answerText(q){if(q.type==="NAT")return String(q.answer);
 const items=Array.isArray(q.answer)?q.answer:[q.answer];return items.map(i=>letter(i)+". "+q.opts[i]).join("\n");}
function makeCard(q){
 const record=validRecord(q);
 const card=elem("article","card");card.id="card-"+q.id;card.setAttribute("aria-label","Question "+q.id);
 const meta=elem("div","meta");meta.append(elem("span","badge","Q"+q.id),elem("span","badge tagtopic",q.topic),elem("span","badge",q.type));card.append(meta,elem("div","exam",q.exam),elem("h2","stem",q.stem));
 if(q.type==="NAT"){
  const input=elem("input","numeric");input.type="text";input.inputMode="decimal";input.setAttribute("aria-label","Numerical answer for question "+q.id);input.placeholder="Type a number";input.value=record?String(record.response):draft[q.id]??"";input.disabled=!!record;card.append(input);
  if(!record){input.addEventListener("input",()=>draft[q.id]=input.value);input.addEventListener("keydown",ev=>{if(ev.key==="Enter")submit(q,input.value)});const row=elem("div","submitrow");const b=elem("button","primary","Check answer");b.type="button";b.addEventListener("click",()=>submit(q,input.value));row.append(b,elem("small","","Original numerical-answer question; no options."));card.append(row);}
 }else{
  if(q.type==="MSQ")card.append(elem("p","tip","Select every correct option, then tap Check answer."));
  const list=elem("div","optionList");list.setAttribute("role","group");list.setAttribute("aria-label","Options");
  const selected=record?(Array.isArray(record.response)?record.response:[record.response]):q.type==="MSQ"?(draft[q.id]??[]):[];
  const correctOptions=Array.isArray(q.answer)?q.answer:[q.answer];
  q.opts.forEach((opt,i)=>{
   const label=elem("label","choice");const input=elem("input");
   input.type=q.type==="MSQ"?"checkbox":"radio";input.name="answer-"+q.id;input.value=String(i);input.checked=selected.includes(i);input.disabled=!!record;
   if(record){
     label.classList.add("locked");
     if(correctOptions.includes(i))label.classList.add("good");
     else if(selected.includes(i))label.classList.add("bad");
   }else if(input.checked)label.classList.add("selected");
   label.append(input,elem("span","labelLetter",letter(i)+"."),elem("span","choiceText",opt));
   if(record&&correctOptions.includes(i))label.append(elem("span","mark","✓"));
   else if(record&&selected.includes(i))label.append(elem("span","mark","✕"));
   if(!record)input.addEventListener("change",()=>{
    if(q.type==="MCQ"){submit(q,i);}
    else { let set=new Set(draft[q.id]??[]);if(input.checked)set.add(i);else set.delete(i);draft[q.id]=[...set];label.classList.toggle("selected",input.checked); }
   });
   list.append(label);
  });
  card.append(list);
  if(q.type==="MSQ"&&!record){const row=elem("div","submitrow");const b=elem("button","primary","Check answer");b.type="button";b.addEventListener("click",()=>submit(q,draft[q.id]??[]));row.append(b);card.append(row);}
 }
 if(record){
  const feed=elem("div","feedback"+(record.correct?"":" wrong"));feed.setAttribute("role","status");
  feed.append(elem("h3","",record.correct?"✓ Correct!":"✕ Incorrect"));
  const p=elem("p");p.append(elem("strong","","Correct answer: "),elem("span","choiceText",answerText(q)));feed.append(p);
  const expl=elem("p");expl.append(elem("strong","","Explanation: "),document.createTextNode(q.explanation));feed.append(expl);
  const src=elem("a","","View question source");src.href=q.url;src.target="_blank";src.rel="noopener noreferrer";feed.append(src);
  const retry=elem("button","retry","Retry this question");retry.type="button";
  retry.addEventListener("click",()=>{delete attempts[q.id];delete draft[q.id];save();if(!attempts[q.id].correct)window.DBMSWrong?.record(q,"Set 2 PYQ · "+q.exam,"set2",a,"run:"+attempts[q.id].time);metrics();const old=$("card-"+q.id);if(old)old.replaceWith(makeCard(q));updateNavigator(filtered(),q.id);});
  const row=elem("div");row.append(retry);feed.append(row);card.append(feed);
 }
 return card;
}
function updateNavigator(list,visibleId){
 let found=visibleId?list.findIndex(x=>x.id===visibleId):-1;
 if(found>=0)position=found;
 const n=list.length;$("filtercount").textContent=n+" matching question"+(n===1?"":"s");
 if(position<0)position=0;if(position>=n)position=Math.max(0,n-1);
 $("gridToggle").textContent=n?"Question "+(position+1)+" / "+n:"No questions";
 ["prev","prevBottom"].forEach(x=>$(x).disabled=position===0||n===0);
 ["next","nextBottom"].forEach(x=>$(x).disabled=position>=n-1||n===0);
 const grid=$("numberGrid");grid.replaceChildren();
 list.forEach((q,j)=>{let c=validRecord(q);let b=elem("button",(j===position?"current ":"")+(c?(c.correct?"hit":"miss"):""),String(q.id));b.type="button";b.setAttribute("aria-label","Go to question "+q.id+(c?c.correct?", correct":", incorrect":""));b.onclick=()=>{position=j;if(mode==="sheet"){const el=$("card-"+q.id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});}else{render();document.querySelector(".card")?.scrollIntoView({behavior:"smooth",block:"nearest"});}};grid.append(b);});
}
function render(){removedCurrent=false;const list=filtered();updateNavigator(list);
 $("navtop").hidden=mode!=="one";$("bottomnav").hidden=mode!=="one";$("numberGrid").hidden=!gridOpen||mode!=="one";
 $("oneMode").classList.toggle("active",mode==="one");$("sheetMode").classList.toggle("active",mode==="sheet");
 $("oneMode").setAttribute("aria-pressed",mode==="one");$("sheetMode").setAttribute("aria-pressed",mode==="sheet");
 const target=$("questions");target.replaceChildren();
 if(list.length===0){let e=elem("div","empty");e.append(elem("h2","","No matching questions"),elem("p","","Change the topic, exam or status filter to continue."));target.append(e);}
 else if(mode==="sheet")list.forEach(q=>target.append(makeCard(q)));else target.append(makeCard(list[position]));
 metrics();
}
function move(delta){if(!(removedCurrent&&delta===1))position+=delta;render();const el=document.querySelector(".card");if(el){const y=el.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:Math.max(0,y),behavior:"smooth"});}}
function init(){
 readState();
 const addOptions=(id,values)=>values.forEach(v=>{let e=elem("option","",v);e.value=v;$(id).append(e)});
 addOptions("topic",[...new Set(Q.map(q=>q.topic))]);addOptions("group",[...new Set(Q.map(q=>q.group))]);
 $("totalHeader").textContent=Q.length;document.querySelector(".progress").setAttribute("aria-valuemax",Q.length);
 ["topic","group","status"].forEach(id=>$(id).onchange=()=>{position=0;render();});
 $("oneMode").onclick=()=>{mode="one";position=0;render()};$("sheetMode").onclick=()=>{mode="sheet";gridOpen=false;render()};
 $("prev").onclick=$("prevBottom").onclick=()=>move(-1);$("next").onclick=$("nextBottom").onclick=()=>move(1);
 $("gridToggle").onclick=()=>{gridOpen=!gridOpen;$("numberGrid").hidden=!gridOpen;$("gridToggle").setAttribute("aria-expanded",gridOpen)};
 $("reset").onclick=()=>{if(confirm("Reset all answers and scores for Set 2?")){attempts={};draft={};save();position=0;render();toast("Progress reset.");}};
 render();
}
if(typeof document!=="undefined")document.addEventListener("DOMContentLoaded",init);
