const http=require("http"),fs=require("fs"),path=require("path");
const {LiveCrew}=require("./src");
const crew=new LiveCrew();
const port=process.env.PORT||8790;
http.createServer((req,res)=>{
  if(req.url==="/api/status"){
    res.writeHead(200,{"Content-Type":"application/json"});
    return res.end(JSON.stringify(crew.status()));
  }
  if(req.url==="/api/demo-comment"){
    crew.onComment({author:"Penonton",text:"Zona ini bertahan atau jebol?"});
    res.writeHead(200,{"Content-Type":"application/json"});
    return res.end(JSON.stringify({ok:true}));
  }
  const file=path.join(__dirname,"public","index.html");
  res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});
  res.end(fs.readFileSync(file));
}).listen(port,()=>console.log("TRACAS Live Crew Agents http://127.0.0.1:"+port));
