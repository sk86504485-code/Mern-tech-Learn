const nodemailer = require('nodemailer')
 const createTransport=nodemailer.createTransport({
    service:"Gmail",
    auth:{
        user:'sk86504485@gmail.com',
        pass:'wchq kwvd znbb atve'
    }
 })

 module.exports=createTransport

