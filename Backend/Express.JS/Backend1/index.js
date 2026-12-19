const express=require('express')
 const app= express()
  const connectDB= require('./confing/db')
 const port=4000
app.use(express.json())
connectDB()
const userRouter= require('./routes/userRoute')
const productRouter=require('./routes/productRoute')
const fileRouter=require('./routes/fileRoute')
const cors= require('cors')
app.use('/uploades', express.static('uploades'))

app.use(cors())
app.use('/api/user',userRouter)
app.use('/api/product', productRouter)
app.use('/api/file', fileRouter)

 app.listen(port,()=>{
    console.log(` Server is  running  on ${port}`)
 })