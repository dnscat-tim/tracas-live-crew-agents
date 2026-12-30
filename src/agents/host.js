// Agen Host: SATU suara serial, antre maks 1 ucapan menunggu.
// TTS disuntikkan pengguna (fungsi async text->void); gagal = lewati diam,
// TIDAK diganti suara lain.
class Host {
  constructor(speak){ this.speak=speak; this.busy=false; this.waiting=null; this.spoken=[]; }
  async say(text,priority=1){
    const job={text,priority};
    if(this.busy){
      if(!this.waiting || priority>this.waiting.priority) this.waiting=job;
      return "antre";
    }
    return this._run(job);
  }
  async _run(job){
    this.busy=true;
    try{ await this.speak(job.text); this.spoken.push(job.text); }
    catch(e){ /* diam, satu suara tidak diganti */ }
    this.busy=false;
    if(this.waiting){ const w=this.waiting; this.waiting=null; return this._run(w); }
    return "selesai";
  }
  answerComment(c,context=""){
    return this.say(`Komentar dari ${c.author}: ${c.text}. ${context} Edukasi, belum terbukti.`,2);
  }
}
module.exports={Host};
