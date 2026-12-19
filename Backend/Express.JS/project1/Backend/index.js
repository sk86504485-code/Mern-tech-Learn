const express= require('express')
const cors =require('cors')
const dotenv=require('dotenv')
const connectDb=require('./config/db')


dotenv.config()
const app= express()
 const port=process.env.PORT
  app.use(cors())
  app.use(express.json())
 connectDb()
const userRouter=require('./Routes/userRoute')
app.get("/", (req, res) => {
    res.send("Server is working!");
});

app.use('/api/user',userRouter)




 app.listen(4000,()=>{
    console.log(`Server is renning on port ${port}`)
    
 })


