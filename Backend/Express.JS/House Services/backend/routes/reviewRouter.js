const express=require('express')
const {createReview, getAll, getAllAdmin, updateReview, deleteReview}=require('../controllers/reviewController')


const router= express.Router();

router.post('/create', createReview)
router.get('/getall',getAll)
router.get('/getalladmin',getAllAdmin)
router.put('/update/:id',updateReview)
router.delete('/delete/:id',deleteReview)


module.exports=router