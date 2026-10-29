const fs =require('fs')

fs.unlink("note.txt",(err,data)=>{
    if(err){
        console.log(err)
    }else{
        console.log(data)
    }
})