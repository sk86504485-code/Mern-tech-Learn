const  express =require('express');
 
const sever= express()
const port=3000;

//routes

sever.get('/',(req,res)=>{
    res.json({message:"server is running"})

})

//params :- parameter

sever.get('/user/:id',(req,res)=>{
    const {id}= req.params
     console.log(id);
     res.json({ message:`your id is : ${id}`})
})

// query  :-

sever.get('/search',(req,res)=>{
    console.log(req.query.name)
    res.json({message: req.query.name})
})


// body 

sever.listen(port,()=>{
    console.log("sever in running ")
})