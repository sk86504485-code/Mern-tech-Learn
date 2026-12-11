const mongoose= require('mongoose')

const connectDB= async()=>{
    try {
        mongoose.connect('mongodb://localhost:27017/BackendP1')
        console.log("MongoDB connected successfully");
        
        
    } catch (error) {
        console.log(error);
        
        
    }
}
module.exports=connectDB

