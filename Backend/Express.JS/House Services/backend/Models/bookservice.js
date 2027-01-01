const mongoose=require('mongoose')

const bookSrviceSchema= new mongoose.Schema({
    service:{
        type:String,
    
    },
    date:{
        type:Date,
    
    },
    time:{
        type:String,
    
    },
    duretion:{
        type:Number,
    
    },
    pricingType:{
        type:String,
    
    },
    budget:{
        type:Number
    },
    /*problemfile:{
        type:[String]
    },*/
    name:{
        type:String,
    
    },
    phone:{
        type:String,
    
    },
    email:{
        type:String,
    
    },
    address:{
        type:String,
    
    },
    city:{
        type:String
    },
    state:{
        type:String
    },
    landmark:{
        type:String
    },
    pincode:{
        type:Number
    },
    status:{
        type:String,
        default:"Pending"
    },
    createAt:{
        type:Date,
        default:Date.now()
    }



})
module.exports=mongoose.model('Bookservice', bookSrviceSchema)