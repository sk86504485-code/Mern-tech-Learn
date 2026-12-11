const express=require('express')
const upload = require('../middleware/uploadsfile')
const {filesystem,gitFile}=require('../controller/fileController')

const router=express.Router()

router.post('/createfile',upload.array('images',5),filesystem)
router.get('/git-all',gitFile)

module.exports=router;
