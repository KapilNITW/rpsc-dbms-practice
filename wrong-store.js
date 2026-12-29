(()=>{'use strict';
const KEY='dbms-wrong-attempted-v1';
function read(key=KEY,fallback={}){try {return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,v){try{localStorage.setItem(key,JSON.stringify(v));return true}catch{return false}}
function normalize(q,origin,prefix){return {id:prefix+':'+q.id,stem:q.stem,opts:q.opts||[],answer:q.answer,type:q.type||'MCQ',explanation:q.explanation||'',topic:q.topic||q.category||'DBMS',category:q.category||'',origin,kind:q.kind||'PYQ',refs:q.refs||(q.url?[{exam:q.exam||origin,url:q.url,relation:'actual'}]:[])}}
function correct(q,response){if(q.type==='NAT'){let x=String(response??'').trim().replace(/,/g,''),y=String(q.answer).trim().replace(/,/g,'');return x!==''&&Number.isFinite(Number(x))&&Number(x)===Number(y)}if(q.type==='MSQ'){return Array.isArray(response)&&response.length===q.answer.length&&[...response].sort((a,b)=>a-b).every((v,i)=>v===[...q.answer].sort((a,b)=>a-b)[i])}return response===q.answer}
function recordMany(events,missingOnly=false){const data=read();let changed=false;for(const e of events){const q=normalize(e.q,e.origin,e.prefix);if(correct(q,e.response))continue;let old=data[q.id];if(missingOnly&&old)continue;let seen=old?.seen||[];if(e.token&&seen.includes(e.token))continue;const now=Date.now();data[q.id]={...q,firstAt:old?.firstAt||now,lastAt:now,lastWrong:e.response,mistakes:(old?.mistakes||0)+1,revisionAttempts:old?.revisionAttempts||0,mastered:false,seen:e.token?[...seen,e.token].slice(-60):seen};changed=true}if(changed)write(KEY,data);updateBadges();return changed}
function record(q,origin,prefix,response,token){return recordMany([{q,origin,prefix,response,token}])}
function revise(id,response){const data=read(),q=data[id];if(!q)return false;const ok=correct(q,response);q.revisionAttempts=(q.revisionAttempts||0)+1;q.lastRevision=Date.now();q.mastered=ok;if(!ok){q.mistakes++;q.lastWrong=response;q.lastAt=Date.now()}write(KEY,data);updateBadges();return ok}
function list(){return Object.values(read()).sort((a,b)=>b.lastAt-a.lastAt)}
function pending(){return list().filter(q=>!q.mastered).length}
function updateBadges(){if(typeof document==='undefined'||!document.querySelectorAll)return;for(const n of document.querySelectorAll('[data-wrong-count]'))n.textContent=pending()}
function importOld(){let events=[];const a=read('dbms-pyq-set2-v1-71');for(const q of window.QUESTIONS||[]){const x=a[q.id];if(x?.correct===false)events.push({q,origin:'Set 2 PYQ'+(q.exam?' · '+q.exam:''),prefix:'set2',response:x.response,token:'legacy:'+x.time})}const b=read('dbms-advanced-250-v1');for(const q of window.ADVANCED_QUESTIONS||[]){const x=b[q.id];if(Number.isInteger(x)&&x>=0&&x!==q.answer)events.push({q,origin:'Advanced 250',prefix:'advanced',response:x,token:'legacy'})}
const m=read('dbms-predicted-30-v1',null);if(m?.submitted||m?.deadline&&Date.now()>=m.deadline){for(const q of window.PREDICTED_QUESTIONS||[]){const x=m.answers?.[q.id];if(Number.isInteger(x)&&x>=0&&x!==q.answer)events.push({q,origin:'Original predicted mock',prefix:'pred',response:x,token:'legacy:'+m.started})}}
recordMany(events,true)}
window.DBMSWrong={read,write,correct,record,recordMany,revise,list,pending,updateBadges,importOld};
if(typeof document!=='undefined'){document.addEventListener('DOMContentLoaded',()=>{importOld();updateBadges()});window.addEventListener?.('storage',updateBadges)}
})();
