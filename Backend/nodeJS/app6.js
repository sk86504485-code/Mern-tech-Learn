const fs =require('fs');

 fs.appendFile("note.txt","\n This is new line created by append fuction fo fs modules",(err,data)=>{
    if(err){
        console.log(err)
    }else{
        console.log(data)
    }
 })