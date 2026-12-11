 import express from 'express'

 const app= express()

 
 
 app.get("/",(req,res)=>{
    res.send("server is running  home route")
 })

 app.get("/about",(req,res)=>{
    res.send("about page")
 })

 app.get("/contact",(req,res)=>{
    res.send("contact page")
 })

 app.get("/services",(req,res)=>{
    res.send(" services page")
 })

 app.get("/note",(req,res)=>{
    res.send("Note page")
 })


 app.get("/result",(req,res)=>{
    res.send("Result page")
 })

 app.get("/shoping",(req,res)=>{
    res.send("shopping page")
 })

 app.get("/youtube",(req,res)=>{
    res.send("youtube pages")
 })

 app.get("/facebook",(req,res)=>{
    res.send("facebook pages")
 })
 app.get("/instagram",(req,res)=>{
    res.send("instagram pages")
 })

 app.listen(3000,()=>{
    console.log("server is running on 3000 port")
 })