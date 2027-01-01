
const mongoose=require('mongoose')
const categorySchema= new mongoose.Schema({
    name:String,
    des:String,
    image:String,
    public_id:String
})
const category = mongoose.model('Category', categorySchema)

module.exports=category