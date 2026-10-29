 const http =require('http')
 const fs =require('fs');
 const  qs=require('querystring')

 const server =http.createServer((req,res)=>{
    
    if(req.url=='/'&& req.method=='GET'){
        res.end(fs.readFileSync('form.html','utf8'))
    }else if ( req.url=='/register' && req.method=='POST'){
        fs.readFile('users.json','utf8',(err,data)=>{
            if(err){
                console.log(err)
                res.end(err)
            }else{

                 let users = data? JSON.parse(data):[]
                 let body='';
                    req.on('data',d=>body+=d)
                   req.on('end',()=>{
                    
                        let user=qs.parse(body)
                         
                         users.push({
                             name:user.name,
                             email:user.email,
                             password:user.password
                         }) 
                         fs.writeFile('users.json',JSON.stringify(users ,null,2), err=>{
                            if(err){
                                return res.end("Error saving user")
                            }
                            res.end("Users registerd")      
                         })                       
                    })
                }
            })
            
            
        }
     

 })


 server.listen(3000,()=>{
    console.log("server sart on pord number 3000")
 })