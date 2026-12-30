// Agen Analis Swarm: 12 agen kecil memberi suara BULL/BASE/BEAR.
// Aturan mengikuti sumber kebenaran tunggal tracas-swarm-xauusd
// swarm/aturan.py: keputusan pemenang >=7/12 unggul >=2; rem
// konsensus ekstrem pemenang >=9/12 atau margin >=8 (alarm
// konsensus 80% lama dihapus: ekstrem terbukti terburuk).
const AGENTS=["Struktur","Zona Fresh","Yield","Dolar","Sesi","Momentum",
  "Likuiditas","FVG","Candle","Fundamental","Volatilitas","Sentimen"];
const KELUARGA={Tren:["Struktur","Volatilitas","Sentimen"],
  Zona:["Zona Fresh","Likuiditas","FVG"],
  Berita:["Yield","Dolar","Fundamental"],
  Tenaga:["Momentum","Candle"],"Jam Pasar":["Sesi"]};
class SwarmAnalyst {
  constructor(){ this.votes={}; AGENTS.forEach(a=>this.votes[a]="BASE"); }
  vote(agent,dir){ if(AGENTS.includes(agent)&&["BULL","BASE","BEAR"].includes(dir)) this.votes[agent]=dir; return this.result(); }
  result(){
    const c={BULL:0,BASE:0,BEAR:0};
    Object.values(this.votes).forEach(v=>c[v]++);
    const total=AGENTS.length, pct={};
    for(const k in c) pct[k]=Math.round(c[k]/total*100);
    const top=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
    const margin=Math.abs(c.BULL-c.BEAR);
    const remEkstrem=Math.max(c.BULL,c.BEAR)>=9||margin>=8;
    let keputusan="TUNGGU DULU";
    if(c.BULL>=7&&c.BULL-c.BEAR>=2) keputusan="ARAH NAIK";
    else if(c.BEAR>=7&&c.BEAR-c.BULL>=2) keputusan="ARAH TURUN";
    const keluarga={};
    for(const [nama,anggota] of Object.entries(KELUARGA)){
      const k={BULL:0,BASE:0,BEAR:0};
      anggota.forEach(a=>k[this.votes[a]]++);
      keluarga[nama]=k;
    }
    return {counts:c,pct,top,consensus:pct[top],margin,remEkstrem,
      keputusan,keluarga,label:"EDUKASI - BELUM TERBUKTI"};
  }
}
module.exports={SwarmAnalyst,AGENTS,KELUARGA};
