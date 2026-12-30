// Agen Penjaga Suara: meter level, anti-over, deteksi bisu/brebet.
class VoiceGuard {
  constructor(opts={}){ this.peakDb=opts.peakDb??-1; this.samples=0; this.loud=0; this.peak=-Infinity; }
  feed(db){ this.samples++; if(db>-20)this.loud++; if(db>this.peak)this.peak=db;
    return {over:db>this.peakDb,peak:this.peak}; }
  health(){
    if(this.samples===0) return {status:"belum-ada-sampel"};
    const ratio=this.loud/this.samples;
    return {status:ratio<0.02?"bisu":(this.peak>this.peakDb?"over":"sehat"),
      samples:this.samples,peakDb:this.peak,loudRatio:+ratio.toFixed(3)};
  }
  reset(){ this.samples=0;this.loud=0;this.peak=-Infinity; }
}
module.exports={VoiceGuard};
