const express=require('express')
const { ContactCreate, GetAll, updateStatus}=require('../controllers/contactController')

const router=express.Router()

router.post('/create', ContactCreate)
router.get('/getall', GetAll)
router.post('/status/:id', updateStatus)


module.exports=router;