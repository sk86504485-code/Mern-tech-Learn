const mongoose=require('mongoose')

const reviewSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        
    },
    review:{
        type:String,
        required:true
    },
    status:{
      type:String,
      default:"Pending",
      required:true
    },
    createAt:{
        type:Date,
        default:Date.now()
    }


})
module.exports=mongoose.model("review",reviewSchema)
