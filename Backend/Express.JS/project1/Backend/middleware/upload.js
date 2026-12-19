const  multer=require('multer')

const storage= multer.diskStorage({})

const upload=multer({
    storage,
    limit:{
        fileSize:2*1020*1024
    }
})


module.exports=upload