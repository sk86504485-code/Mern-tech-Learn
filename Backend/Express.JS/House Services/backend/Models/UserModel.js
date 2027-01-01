const mongoose=require('mongoose')
 const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    gender:String,
    phone:String,
    role:{
        type:String,
        enim:['admin','user' , 'worker'],
        default:'user'
    }
 })
 module.exports= mongoose.model('User', userSchema)