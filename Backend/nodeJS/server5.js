const http =require('http')
const fs=require('fs')
const qs=require('querystring')
const nodemailer= require('nodemailer');   //npm i nodemailer
const { log } = require('console');

const transporter = nodemailer.createTransport({
  service: "GmailWorkspace",
  auth: {
    user: "me@mydomain.com",
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

let emps=[];
const server= http.createServer((req, res)=>{
    if(req.url=='/'&& req.method=='GET'){
        res.end(fs.readFileSync('signup.html','utf8'))
    }else if(req.url=='/signup' && req.method=="POST"){
        fs.readFile('emp.json',(err,data)=>{ 
            if(err){
                console.log(err)
                return;
            }   
            emps= data ? JSON.parse(data):[];
            let body='';
            req.on('data', d=>body+=d)
            let psss=Math.floor(1000000+Math.random()*9000000)
            req.on('end',()=>{
                let bodyData=qs.parse(body)
                //console.log("body",body)
               emps.push({
                name:bodyData.name,
                email:bodyData.email,
                password:psss,
                isToStepOn:false
               })
            })
            res.end(JSON.stringify(emps))
        })
           
    }
})



server.listen(3000, ()=>{
    console.log("server5 is running")
})