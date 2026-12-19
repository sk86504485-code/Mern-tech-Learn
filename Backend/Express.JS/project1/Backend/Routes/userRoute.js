const express=require('express')
const upload=require('../middleware/upload')
const{ createUser}=require('../controller/userController')

const router=express.Router()


router.post('/create',upload.single('image'),createUser)


module.exports=router