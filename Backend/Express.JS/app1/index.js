/*const http= require('http')

http.createServer((req ,res)=>{
     res.end("server is running")
}).listen(3000,()=>{})*/

//How to create  server in expressJS

const express= require('express');

const server=express()

server.get('/',(req, res)=>{
    res.send("server is running")
})

server.post('/add',async(req,res)=>{
    res.send("Added")
})
server.get('/about',(req, res)=>{
    res.send("About Page")
})
server.get('/contact',(req,res)=>{
    res.send("Contact page")
})


server.listen(3000,()=>{
    console.log("sever is running on port number 3000")
})