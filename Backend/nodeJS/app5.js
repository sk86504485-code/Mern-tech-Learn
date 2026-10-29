const fs =require('fs')

let data= fs.readFileSync('note.txt','utf-8')

console.log(data)



fs.readFile("note.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err)
    }else{
        console.log(data)
    }
})