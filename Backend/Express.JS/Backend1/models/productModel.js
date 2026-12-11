 const  mongoose= require('mongoose')


 const productSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    discription:{
        type:String,
        ruqired: true
    },
    price:{
        type:Number
    },
    catagory:{
        type:String
    },
    brand:{
        type:String
    },
    stock:{
        type:Number
    },
    rating:{
        type : Number
    },
  
 })

 module.exports= mongoose.model('product' ,productSchema)