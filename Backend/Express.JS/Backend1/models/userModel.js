const mongoose= require('mongoose')
 
const userSchems = new mongoose.Schema({
    name:{
        type:String,
        required: true 
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String
    },
    phone:{
        type:Number
    }
})

module.exports= mongoose.model('User',userSchems)