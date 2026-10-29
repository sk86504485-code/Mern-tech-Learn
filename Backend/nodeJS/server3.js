const http= require("http");
const fs = require('fs')

const server = http.createServer((req,res)=>{
    if(req.url=='/' && req.method=='GET'){
        fs.readFile('table.html' , 'utf8',(error,data)=>{
            res.writeHead(200,{"contant-type":"text/html"})
            res.end(data)

        })
    }else if( req.url=='/get-data' && req.method=='GET' ){
        fs.readFile('users.json' ,'utf8',(err,data)=>{
            res.writeHead(200 , {"contant-type":'application/json'})
            res.end(data)
        })
    }else if(req.url=='/update'&& req.method=="PUT"){
        let body="";
        req.on('data',d=>body+=d)
        req.on('end',()=>{
            const newData=JSON.parse(body)
            const users=JSON.parse(fs.readFileSync('users.json','utf8'))
            const updatedUsers =users.map((user)=>{
                if(user.email==newData.oldEmail){
                    return{
                        name:newData.name,
                        email:newData.email,
                        password:newData.password
                    }
                }
                return user
            })
            fs.writeFile('users.json',JSON.stringify(updatedUsers,null,2),'utf8',
             (error) => {

        if (error) {
            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "Error updating user"
            }));
        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "User updated successfully"
        }));
    }
        
        
        )

          /*  res.writeHead(200 ,{"Contant-Type":"application/json"})
            res.end(JSON.stringify({message:"User updated Succesfully"}))*/
        })
    }
})


server.listen(3000, ()=>{
    console.log("server3 is running")
})