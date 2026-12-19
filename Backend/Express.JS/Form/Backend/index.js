const dotenv=require('dotenv')
dotenv.config()


const express=require('express')
const cors=require('cors')
const connectDb=require('./config/db')
const formRouter=require('./routes/formRoute')
const port= process.env.PORT


const app=express()

app.use(cors())
app.use(express.json())
connectDb()
app.get("/", (req, res) => {
    res.send("Server is working!");
});
app.use('/api',formRouter)


app.listen(port,()=>{
    console.log(`Server is start port ${port}`);
    
})