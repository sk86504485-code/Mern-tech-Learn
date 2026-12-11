const express=require('express')

const server=express()


server.get('/',(req,res)=>{
 res.send('server is running home page')
})
server.get('/contact',(req,res)=>{
    res.send('contact pages')
})
server.listen(3000 ,()=>{
    console.log('sever  is running port number 3000')
})