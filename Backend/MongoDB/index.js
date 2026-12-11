const http= require('http')

const {MongoClient ,ObjectId}=require('mongodb')
const fs= require('fs')
const qs= require('querystring')

let collection


const client= new MongoClient('mongodb://localhost:27017/')
 async function connect(){
    await client.connect()
    console.log('MongoDB connected successfully')
    const db=client.db('college')
    collection=db.collection('students')
 }


const server=http.createServer(async(req,res)=>{
    if(req.url=='/'&& req.method=='GET'){
        res.end(fs.readFileSync('form.html', 'utf8'))
    }else if(req.url=='/register' && req.method=='POST'){
        let body=""
        req.on("data", (d)=>body+=d);
        req.on('end',async()=>{
            const data=qs.parse(body)
           const count = await collection.countDocuments();
            
            await collection.insertOne({
                _id:new ObjectId(),
                name:data.name,
                email:data.email,
                phone:data.phone
                
            })
            
            res.end("data save successfully")

        })

    }
    else if(req.url=='/students' && req.method=='GET'){
    const data = await collection.find().toArray()
    res.end(JSON.stringify(data))

    }
    else if( req.url=='/delete' && req.method=="POST"){
        let body=''
        req.on('data',d=>body+=d)
        req.on('end',async()=>{
            const data=qs.parse(body)
            await collection.deleteOne({
                _id:new ObjectId(data.id)
            })
            res.end("delete successfully")
        })
    }
})
connect()
server.listen(3000 ,()=>{
    console.log("server in running ")
})
 