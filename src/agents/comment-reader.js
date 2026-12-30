// Agen Pembaca Komentar: saring spam/duplikat/kata kasar, antre prioritas.
const BAD = ["judol","slot gacor","pinjol","http://","https://","wa.me/"];
class CommentReader {
  constructor(opts={}){ this.seen=new Set(); this.queue=[]; this.max=opts.max||50; }
  ingest(c){
    if(!c || !c.text) return {ok:false,reason:"kosong"};
    const text=String(c.text).trim();
    const key=(c.author||"")+"|"+text.toLowerCase();
    if(this.seen.has(key)) return {ok:false,reason:"duplikat"};
    if(BAD.some(b=>text.toLowerCase().includes(b))) return {ok:false,reason:"spam"};
    this.seen.add(key);
    const item={author:c.author||"Penonton",text,at:Date.now(),
      priority:/\?|bertahan|jebol|zona|harga/i.test(text)?2:1};
    this.queue.push(item);
    this.queue.sort((a,b)=>b.priority-a.priority||a.at-b.at);
    if(this.queue.length>this.max) this.queue.length=this.max;
    return {ok:true,item};
  }
  next(){ return this.queue.shift()||null; }
  size(){ return this.queue.length; }
}
module.exports={CommentReader};
