const http= require('http')
const qs= require('querystring');
const fs= require('fs')
const nodemailer = require('nodemailer')
 let otps={}
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: "sk86504485@gmail.com",
    pass:'lwku ljfl dzey msyi',
  },
});
const server= http.createServer((req,res)=>{
    if(req.url=="/"){
        res.end(fs.readFileSync('otp.html','utf8'))
    }else if(req.url=='/send'&& req.method=="POST"){
           let body ="";
            let otp =Math.floor(100000 + Math.random()*900000);
           req.on("data", (d)=>body+=d)
           
           req.on('end',async()=>{
            let {email}= qs.parse(body)
            try{
                await transporter.sendMail({
                    from:"sk86504486@gmail.com",
                    to:email,
                    subject:"OTP ",
                    text:` your  OTP is ${otp}`
                })
                otps[email]={
                    otp:otp,
                    expire:Date.now()+2*60*600
                };
                res.end(fs.readFileSync('otpverify.html','utf8'))
               // res.end("otp sent")

            } catch(error){
                res.end(error.message)
            } 
          })
        
          
        }


        else if(req.url=="/verify" && req.method=="POST"){
            let body="";
            req.on('data',(d)=>body+=d)
            req.on('end' , async()=>{
                let { email, otp}=qs.parse(body);
                let  saveData= otps[email]
                if(saveData && saveData.otp==otp && Date.now()<saveData.expire){
                    delete otps[email]
                    res.end("OTP verified Successfully")
                }else{
                    res.end("wrong OTP")
                }
            })

        }
       
    })
    


    server.listen(3000,()=>{
        console.log("server in running on part 3000")
    })
     

