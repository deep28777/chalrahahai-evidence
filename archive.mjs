import {createHash} from 'node:crypto';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const origin="https://chalrahahai-collector.deepanshujaiswal48.workers.dev/v1/evidence/";
const day=86400000,ist=19800000,today=Math.floor((Date.now()+ist)/day);
const first=Date.parse('2026-12-26T00:00:00Z')/day;
const hash=body=>createHash('sha256').update(body).digest('hex');
const saved=fs.existsSync("days")?fs.readdirSync("days").filter(s=>/^\d{4}-\d\d-\d\d$/.test(s)).sort():[];
const last=saved.length?Date.parse(saved.at(-1)+"T00:00:00Z")/day:first;
const start=Math.max(first,Math.min(last,today-3));
for(let i=start;i<today;i++){
 const date=new Date(i*day).toISOString().slice(0,10);
 const response=await fetch(origin+date+".json",{redirect:"error",signal:AbortSignal.timeout(20000)});
 assert.equal(response.status,200);
 const data=await response.json();
 assert.equal(data.date,date);
 const expected=i===first?2:24;
 if(data.hours.length!==expected)throw Error("Incomplete hour set on "+date+"; retry when the collector has caught up");
 const dir="days/"+date;
 fs.mkdirSync(dir,{recursive:true});
 const manifest=[];
 for(const [index,h] of data.hours.entries()){
   assert.equal(h.hour,index+24-expected);
   assert.equal(hash(h.payload),h.sha256);
   const parsed=JSON.parse(h.payload);
   assert.deepEqual(Object.keys(parsed),["version","hourUTC","checks"]);
   assert.equal(parsed.version,1);
   assert.equal(parsed.hourUTC,new Date(i*day-ist+h.hour*3600000).toISOString());
   for(const item of parsed.checks){
     assert.ok(Array.isArray(item)&&item.length===5);
     const [page,minute,n,state,id]=item;
     assert.ok(typeof page==="string"&&/^[a-z0-9-]{1,40}$/.test(page));
     assert.ok(Number.isInteger(minute)&&minute>=0&&minute<60);
     assert.ok(Number.isInteger(n)&&n>=0&&n<=2);
     assert.ok(["unknown","ok","partial","down","blocked","slow"].includes(state));
     assert.ok(id===null||(typeof id==="string"&&/^[A-Za-z0-9_-]{8,60}$/.test(id)));
   }
   const file=String(h.hour).padStart(2,"0")+".json";
   preserve(dir+"/"+file,h.payload);
   manifest.push(h.sha256+"  "+file);
 }
 preserve(dir+"/SHA256SUMS",manifest.join("\n")+"\n");
 console.log("Verified",date,manifest.length,"hours");
}
function preserve(path,text){
 if(fs.existsSync(path))assert.equal(hash(fs.readFileSync(path)),hash(text),"Existing archive differs: "+path);
 else fs.writeFileSync(path,text,{flag:"wx"});
}
