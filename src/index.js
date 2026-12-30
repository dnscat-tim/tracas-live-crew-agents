const {CommentReader}=require("./agents/comment-reader");
const {Host}=require("./agents/host");
const {Director}=require("./agents/director");
const {SwarmAnalyst}=require("./agents/swarm-analyst");
const {VoiceGuard}=require("./agents/voice-guard");
const {Sfx}=require("./agents/sfx");
const {ClipCutter}=require("./agents/clip-cutter");
const {ScheduleManager}=require("./agents/schedule-manager");

// Orkestrator kru: komentar -> host menjawab, swarm -> sutradara memilih
// scene, SFX mengikuti kejadian, klip ditandai saat konsensus tinggi.
class LiveCrew {
  constructor(opts={}){
    this.comments=new CommentReader();
    this.host=new Host(opts.speak||(async t=>console.log("[host]",t)));
    this.director=new Director();
    this.swarm=new SwarmAnalyst();
    this.voice=new VoiceGuard();
    this.sfx=new Sfx(opts.playSfx);
    this.clips=new ClipCutter();
    this.schedule=new ScheduleManager(opts.sessions,opts.off);
    this.startedAt=Date.now();
  }
  async onComment(c,context=""){
    const r=this.comments.ingest(c);
    if(!r.ok) return r;
    this.sfx.fire("komentar");
    const scene=this.director.decide({comment:true});
    await this.host.answerComment(r.item,context);
    return {ok:true,scene};
  }
  onSwarmVote(agent,dir){
    const res=this.swarm.vote(agent,dir);
    this.sfx.fire("agen");
    if(res.alarm){
      this.sfx.fire("alarm");
      this.clips.mark((Date.now()-this.startedAt)/1000,"konsensus "+res.top,3);
      this.host.say(`Konsensus swarm ${res.top} ${res.consensus} persen. Edukasi, belum terbukti.`,3);
    }
    return {...res,scene:this.director.decide({consensus:res.consensus})};
  }
  status(){
    return {scene:this.director.scene,swarm:this.swarm.result(),
      voice:this.voice.health(),commentsWaiting:this.comments.size(),
      nextSession:this.schedule.next(),clips:this.clips.best(),
      label:"EDUKASI - BELUM TERBUKTI"};
  }
}
module.exports={LiveCrew,CommentReader,Host,Director,SwarmAnalyst,VoiceGuard,Sfx,ClipCutter,ScheduleManager};
