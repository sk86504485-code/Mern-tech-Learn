const http= require('http')
const fs =require('fs')
 const PORT=3000;
const server=http.createServer((req,res)=>{

    if(req.url =='/' && req.method=='GET'){
        res.end(fs.readFileSync("index.html","utf8"))
       
    }
    else if(req.url =='/about' && req.method=="GET" ){
        res.end("About Page")
    }
    
})

server.listen(PORT ,()=>{
    console.log(`server is running on  http://localost:${PORT} `)
})