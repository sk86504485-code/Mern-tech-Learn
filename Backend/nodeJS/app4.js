const { error } = require('console');
var fs= require('fs');

fs.writeFile( "note.txt","This is user text page create by node js ",(error,data)=>{
    if(error){
        console.log(error)
    }
    else{
        console.log("File created")
    }
})


