// Agen Manajer Jadwal: sesi live dan off, zona waktu pengguna.
class ScheduleManager {
  constructor(sessions=[{name:"Pagi",start:"07:00"},{name:"London",start:"15:00"},
    {name:"New York",start:"20:00"}],off="05:00"){
    this.sessions=sessions; this.off=off;
  }
  next(now=new Date()){
    const mins=now.getHours()*60+now.getMinutes();
    const toMin=s=>{const[a,b]=s.split(":").map(Number);return a*60+b;};
    const upcoming=this.sessions.filter(s=>toMin(s.start)>mins)
      .sort((a,b)=>toMin(a.start)-toMin(b.start))[0];
    return upcoming||{...this.sessions[0],tomorrow:true};
  }
}
module.exports={ScheduleManager};
