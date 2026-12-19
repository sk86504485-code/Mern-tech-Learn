const mongoose=require('mongoose')

const formSchema= new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
    phone:Number,
    gender:String,
    father:String,
    image:String,
    public_id:String
})
const formuser= mongoose.model('Form',formSchema)
module.exports=formuser