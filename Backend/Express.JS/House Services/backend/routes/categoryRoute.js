const express=require('express')

const upload= require('../middleware/upload')
const { createCategory, getAllCategory, updateCategory, deleteCategory} =require('../controllers/categoryController')

const router=express.Router()

router.post('/create', upload.single('image'), createCategory)
router.get('/getAll', getAllCategory)
router.put('/update/:id',upload.single('image'), updateCategory)
router.delete('/delete/:id', deleteCategory)


module.exports=router