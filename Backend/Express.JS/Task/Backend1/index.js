const express=require('express')
const app= express()
const port=3000
const connecDB=require('./config/db')

connecDB()


app.listen(port,()=>{
    console.log(`Server is running on ${port}`);

})