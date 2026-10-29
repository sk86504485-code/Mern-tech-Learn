const  http =require('http')

const server =http.createServer((req,res)=>{
   res.end("Hello from node.js")
})

server.listen(3000,()=>{
    console.log("server start")
})