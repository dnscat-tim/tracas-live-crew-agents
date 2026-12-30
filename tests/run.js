const assert=require("assert");
const {LiveCrew}=require("../src");
(async()=>{
  const spoken=[];
  const crew=new LiveCrew({speak:async t=>spoken.push(t)});
  let r=await crew.onComment({author:"A",text:"Bertahan atau jebol?"});
  assert.equal(r.ok,true);
  r=await crew.onComment({author:"A",text:"Bertahan atau jebol?"});
  assert.equal(r.ok,false); // duplikat
  r=await crew.onComment({author:"B",text:"slot gacor http://x"});
  assert.equal(r.ok,false); // spam
  assert.equal(spoken.length,1);
  let res;
  ["Struktur","Zona Fresh","Yield","Dolar","Sesi","Momentum","Likuiditas","FVG","Candle","Fundamental"]
    .forEach(a=>res=crew.onSwarmVote(a,"BEAR"));
  assert.equal(res.alarm,true);
  assert.equal(res.scene,"alarm-konsensus");
  crew.voice.feed(-6); crew.voice.feed(-8);
  assert.equal(crew.voice.health().status,"sehat");
  assert.equal(crew.sfx.fire("tick").ok,true);
  assert.equal(crew.sfx.fire("tick").ok,false); // cooldown
  assert.ok(crew.schedule.next().name);
  assert.ok(crew.clips.best().length>=1);
  console.log("SEMUA UJI LULOS");
})();
