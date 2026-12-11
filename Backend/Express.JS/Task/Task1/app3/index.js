const express= require('express')

const server=express()

server.get('/',(req,res)=>{
    res.send("home page")

})
server.get('/contact',(req,res)=>{
    res.send("contact pages")
})

server.get('/about',(req,res)=>{
    res.send("about page")
})

server.listen(3000 ,()=>{
    console.log("server is running port number 3000")
})