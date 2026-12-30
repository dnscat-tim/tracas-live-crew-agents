// Agen SFX: efek suara pelan ber-cooldown, dirundukkan saat host bicara.
// File audio disediakan pengguna (lisensi bebas, mis. Mixkit).
class Sfx {
  constructor(play){ this.play=play; this.last={}; this.ducked=false;
    this.cooldown={tick:2500,agen:5000,komentar:3000,alarm:30000,gelombang:10000}; }
  setDucked(v){ this.ducked=!!v; }
  fire(name){
    const now=Date.now(), cd=this.cooldown[name]??3000;
    if(this.last[name] && now-this.last[name]<cd) return {ok:false,reason:"cooldown"};
    if(this.ducked && (name==="tick"||name==="agen")) return {ok:false,reason:"host-bicara"};
    this.last[name]=now;
    const volume=this.ducked?0.22:1;
    if(this.play) this.play(name,volume);
    return {ok:true,name,volume};
  }
}
module.exports={Sfx};
