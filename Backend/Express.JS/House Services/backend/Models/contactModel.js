const mongoose= require("mongoose")


const contactSchema=  new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        required:true
    },
    subject:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
    status:{
        type:String,
        default:"New"
    },
    createAt :{
        type:Date,
        default:Date.now(),
        expires:45*24*60*60
    }
    
})
module.exports= mongoose.model("Contact",contactSchema);