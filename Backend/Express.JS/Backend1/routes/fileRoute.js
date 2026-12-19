const express=require('express')
const upload = require('../middleware/uploadsfile')
const {filesystem,gitFile,gitSingleproduct}=require('../controller/fileController')

const router=express.Router()

router.post('/createfile',upload.array('images',5),filesystem)
router.get('/git-all',gitFile)
router.get('/get-single/:id',gitSingleproduct)

module.exports=router;
