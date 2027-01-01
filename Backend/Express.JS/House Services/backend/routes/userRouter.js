const express=require('express')
const {createUser, getAllUser, getSingleUser, deleteUser, updateUser, loginUser, sendOtp, verifyOtp}=require('../controllers/userController')

const router= express.Router()

router.post('/create',createUser)
router.get('/get-all',getAllUser)
router.get('/get/:id',getSingleUser)
router.delete('/delete/:id',deleteUser)
router.put('/update/:id',updateUser)
router.post('/login',loginUser)
router.post('/login/send-otp',sendOtp)
router.post('/login/verified-otp',verifyOtp)

module.exports=router
