const express= require('express');
const  app= express();

const port=4000;


//middleware
app.use(express.json())

//routes
  app.get('/',(req,res)=>{
    res.json({message:" Server is running"})
  })
  app.post('/add',(req,res)=>{
    const data=req.body;
     console.log(data);
      res.json({message:data})
  })

  app.listen(port,()=>{
    console.log("server is running port 4000")
  })