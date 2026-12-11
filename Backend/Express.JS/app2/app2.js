import express from 'express'

const app=express()
app.get('/',(req, res)=>{
 res.send('server is running')
})

app.get('/about',(req,res)=>{
    res.json("about page")
})

app.listen(3000, ()=>{
    console.log("server in running on port number 3000")
})