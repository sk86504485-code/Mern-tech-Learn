const mongoose=require('mongoose')


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    phone:{
        type:Number,
        required:true,
    },
    courese:{
        type:String,
        required: true
    },
    password:{
        type:String,
    },
    address:{
        distict:{
            type:String
        },
        state:{
            type:String
        }
    }
})