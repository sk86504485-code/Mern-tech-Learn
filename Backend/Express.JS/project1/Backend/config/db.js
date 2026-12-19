const mongoose=require('mongoose')

const connectDb=async()=>{
    try {
        
        await mongoose.connect(process.env.mongoURI)
         console.log("mongodb connect successfully");
         
        
    } catch (error) {
        console.log(error);
    }

}
module.exports=connectDb