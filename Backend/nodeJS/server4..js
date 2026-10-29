const http =require('http')
const fs=require('fs')
const nodemailer= require('nodemailer');   //npm i nodemailer
const { log } = require('console');

const transporter = nodemailer.createTransport({
  service: "GmailWorkspace",
  auth: {
    user: "me@mydomain.com",
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});


const server= http.createServer((req, res)=>{
    if(req.url=='/'&& req.method=='GET'){
        resizeBy.end(fs.readFileSync('signup.html','utf8'))
    }else if(req.url=='/signup' && req.method=="POST"){
        const emps= fs.readFile('emp.json',(err,data)=>{

            let body='';
            req.on('data', d=>body+=d)
            req.on('end',()=>{
                console.log("body",body)
               console.log("data",data)
            })
        })
           res.end()
    }
})



server.listen(3000, ()=>{
    console.log("server4 is running")
})