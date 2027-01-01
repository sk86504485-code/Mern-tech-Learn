const express=require('express')
const cors= require('cors')
const dotenv=require('dotenv')
const connectDB= require('./config/db')

dotenv.config()
const app=express()
const port= process.env.PORT;
const category=require('./routes/categoryRoute')
const user =require('./routes/userRouter')
const contact= require('./routes/contactRoute')
const review= require('./routes/reviewRouter')
const bookService= require('./routes/bookServiceRoute')


app.use(express.json())
app.use(cors())

connectDB()

app.get('/api/health',(req ,res)=>{
    res.json({message:"API health ok"})
})

app.use('/api/category', category)
app.use('/api/user', user)
app.use('/api/contact',contact)
app.use('/api/review',review)
app.use('/api/book',bookService)

app.listen(4000,()=>{
    console.log(`Server is running port ${port}`)

})