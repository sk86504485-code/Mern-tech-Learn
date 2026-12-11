const express= require('express')

const server= express()

server.get('/',(req,res)=>{
    res.json("server is running home route")
})
server.get('/student',(req,res)=>{
    res.json("student GET route")
})
server.post('/student',(req,res)=>{
    res.json("student post route")
})
server.get('/student/:id',(req,res)=>{
    res.json("student's id get route")
})
server.delete('/student/:id',(req,res)=>{
    res.json("student's id delete route")
})
server.post('/registor',(req,res)=>{
    res.send("registor route")
})
server.get('login',(req, res)=>{
    res.send("login successfully route")
})
server.patch('/profile/:id',(req,res)=>{
    res.send(" student profile route")
})
server.post('/logout',(req, res)=>{
    res.send("logout route")
})
server.get('/about',(req,res)=>{
    res.send("aboute route")
})
server.post('/contact',(req,res)=>{
    res.send("contact route")
})



server.listen(3000 ,()=>{
    console.log("server is runnig on port 3000")
})