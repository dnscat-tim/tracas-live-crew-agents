// Agen Analis Swarm: 12 agen kecil memberi suara BULL/BASE/BEAR.
const AGENTS=["Struktur","Zona Fresh","Yield","Dolar","Sesi","Momentum",
  "Likuiditas","FVG","Candle","Fundamental","Volatilitas","Sentimen"];
class SwarmAnalyst {
  constructor(){ this.votes={}; AGENTS.forEach(a=>this.votes[a]="BASE"); }
  vote(agent,dir){ if(AGENTS.includes(agent)&&["BULL","BASE","BEAR"].includes(dir)) this.votes[agent]=dir; return this.result(); }
  result(){
    const c={BULL:0,BASE:0,BEAR:0};
    Object.values(this.votes).forEach(v=>c[v]++);
    const total=AGENTS.length, pct={};
    for(const k in c) pct[k]=Math.round(c[k]/total*100);
    const top=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
    return {counts:c,pct,top,consensus:pct[top],alarm:pct[top]>=80,
      label:"EDUKASI - BELUM TERBUKTI"};
  }
}
module.exports={SwarmAnalyst,AGENTS};
