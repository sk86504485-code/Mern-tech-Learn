const http=require('http')
const fs= require('fs');
const qs=require('querystring');
const nodemailer = require('nodemailer')

const { text } = require('stream/consumers');
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: "sk86504485@gmail.com",
    pass:'lwku ljfl dzey msyi',
  },
});


const server= http.createServer((req,res)=>{
    if(req.url=='/' && req.method=="GET"){
        res.end(fs.readFileSync('form.html','utf8'))
    }else if( req.url=='/save' && req.method=="POST"){
        let body ="";
        req.on("data", (d)=>body+=d)

        req.on('end',async()=>{
         console.log(body)
         let data= qs.parse(body)
        // console.log(data)
        await transporter.sendMail({
            from :"sk86504485@gmail.com",
            to:data.email,
            subject :"This is demo mail send in  online class",
            text:`Dear  ${data.name}, Thankyou  for creating account for my portal`
        })
        })
        res.end();
    }



}
)

server.listen(3000,()=>{
    console.log("serever in running on port number 3000")
})