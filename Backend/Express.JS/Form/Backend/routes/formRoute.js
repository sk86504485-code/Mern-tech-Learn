const express=require('express')
const upload=require('../middleware/upload')
const {form}=require('../controller/formController')

const router=express.Router()

router.use('/form', upload.single('image'),form)

module.exports=router