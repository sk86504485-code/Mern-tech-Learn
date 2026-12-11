const express= require('express')
const { createUser,loginUser,getSingleUser, updateUser, Userdelete}=require('../controller/userController')

const router=express.Router()
const auth=require('../middleware/auth')

router.post('/createuser', createUser)
router.post('/login',loginUser)
router.get('/get-single',auth,getSingleUser)
router.put('/updateuser',auth,updateUser)
router.put('/delete',auth,Userdelete)

module.exports=router