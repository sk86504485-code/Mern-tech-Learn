const http= require('http')
 const qs = require('querystring')
 const fs= require('fs')


 const server = http.createServer((req,res)=>{
     if(req.url=="/"&& req.method=="GET"){
        res.end
     }
 })
 server.listen(3000,()=>{
    console.log("server is running ")
 })