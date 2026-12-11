import express from 'express'
const server= express()

server.get('/',(req,res)=>{
    res.send('server shart home page')
})
server.post('/add',(req ,res)=>{
    res.send("server sunning on add page")
})
server.listen(3000,()=>{
    console.log('sever is runnig port number 3000')
})