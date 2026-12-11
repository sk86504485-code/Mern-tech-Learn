const mongoose= require('mongoose')


const connectDB = async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/FlowShop')
         console.log(" mongoDB connected successfully ");
         
        
    } catch (error) {
        console.log(error);
        
        
    }
}
 module.exports=connectDB