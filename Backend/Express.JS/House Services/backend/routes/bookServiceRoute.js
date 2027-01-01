const express=require('express');
const upload=require('../middleware/upload')
const { bookServiceCreate, bookGetAll, updateStatus } = require('../controllers/bookServiceController');

const router=express.Router();

router.post('/create', bookServiceCreate)
router.get('/getall',bookGetAll)
router.put('/order/:id',updateStatus)

module.exports=router