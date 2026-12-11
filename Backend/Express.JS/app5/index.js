const express= require('express')


const app=express();

const port =4000;
const mongoose=require('mongoose');


//middleware

 app.use(express.json())
 //DB connectin string

 const mongoURI='mongodb://localhost:27017/DB_name'

 // dB connection

 mongoose.connect(mongoURI)
   .then(()=> console.log(" MomgoDB connect Successfully"))
   .catch((err)=> console.log(err))



//schema
const studentShema=new mongoose.Schema({
    name : String,
    email: String,
    phone: Number
})

//collection model

 const Students = mongoose.model('Students', studentShema)


 // route /api

 app.post('/add',async(req,res)=>{
   try{
    const data =req.body
     const user= await Students.create(data)
     res.json({message :" data Added" ,user})


   }catch (error){
     res.json({message:"server Erronr", error})

   }

 })

 // start server
  app.listen(port,()=>{
    console.log(" server is  start")
  })