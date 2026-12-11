const http=require('http');
const qs=require('querystring');
const fs=require('fs');
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: "sk86504485@gmail.com",
    pass: 'lwku ljfl dzey msyi',
  },
});
let otps=[]

const server= http.createServer((req, res)=>{
    if(req.url=='/'&& req.method=='GET'){
        res.end(fs.readFileSync('signup','utf8'))
    }else if(req.url=='/send' &&  req.method=='POST'){
        let body="";
        req.on('data', (d)=>body+=d);
        let opt = Math.floor(1000+ Math.random()*90000)
        req.on('end',async()=>{
            let {email}= qs.parse(body)
            try{
                const info = await transporter.sendMail({
                     from: 'sk86504485@gmail.com',
                     to: email,
                     subject: "Hello from Deno",
                      text: "This message was sent with Nodemailer running in Deno.",
                    }); 
                    
                    opts[email]={
                        otp:otp,
                        expire:Date.now()+2*60*1000
                    }
                    res.end('otp succesfully send')
            }catch(error){
                res.emit(error.message)
            }
        })
    }
})