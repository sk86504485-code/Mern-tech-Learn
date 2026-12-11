const mongoose =require('mongoose')

const FilesystemSchema= new mongoose.Schema({
    title:{
        type:String
    },
    description:{
        type:String
    },
    price:{
        type:String
    },
    images:[String]
})
module.exports=mongoose.model('filesystem',FilesystemSchema)