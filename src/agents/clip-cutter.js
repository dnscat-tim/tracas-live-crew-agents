// Agen Pemotong Klip: menandai momen terbaik untuk klip pendek.
class ClipCutter {
  constructor(){ this.marks=[]; }
  mark(tSeconds,reason,score=1){
    const m={t:tSeconds,reason,score};
    this.marks.push(m); return m;
  }
  best(n=5){ return [...this.marks].sort((a,b)=>b.score-a.score).slice(0,n)
    .map(m=>({start:Math.max(0,m.t-15),end:m.t+15,reason:m.reason})); }
}
module.exports={ClipCutter};
