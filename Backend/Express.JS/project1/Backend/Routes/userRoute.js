const express=require('express')
const upload=require('../middleware/upload')
const{ createUser,getAllUser, deleteUser, updateUser}=require('../controller/userController')

const router=express.Router()


router.post('/create',upload.single('image'),createUser)

router.get('/all',getAllUser)
router.delete('/delete/:id',deleteUser)
router.put('/update/:id', upload .single('image'),updateUser)


module.exports=router