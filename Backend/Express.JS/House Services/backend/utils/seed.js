const connectDB=require('../config/db')
const Users= require('../Models/UserModel.js')
const createAdmin=async()=>{
 await connectDB()
 const existingAdmin=await Users.findOne({email:"admin@gmail.com"})
 if(existingAdmin){
    console.log('Admin user alredy exists')
    process.exit()
    
}
await Users.create({
    name:'Admin',
    email:'admin@gmail.com',
    password:'admin@123',
    role:'admin'
})
console.log('admin created successfully')
process.exit()
} 

createAdmin()

