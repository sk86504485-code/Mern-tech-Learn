const mongoose= require('mongoose')
const dotenv =require('dotenv')
dotenv.config()


const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGOURI)
        console.log("MOngoDb connect successfully")
    } catch (error) {
        console.log(error)
        
    }
}
module.exports= connectDB;