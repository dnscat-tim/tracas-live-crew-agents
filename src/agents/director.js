// Agen Sutradara: memilih scene dari keadaan live.
class Director {
  constructor(){ this.scene="chart"; }
  decide(state={}){
    if(state.remEkstrem) this.scene="rem-ekstrem";
    else if(state.comment) this.scene="komentar";
    else if(state.bigTrader) this.scene="gelombang";
    else if(state.quietSeconds>120) this.scene="rekap-zona";
    else this.scene="chart";
    return this.scene;
  }
}
module.exports={Director};
