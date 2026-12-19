const User= require('../Models/userModel')
const cloudinary=require('../config/cloudinary')

exports.createUser=async(req,res)=>{
    try{
        const {name,email,phone}=req.body
        if(!req.file){
            return res.status(400).json({message:"Please upload an image"})
        }
        const result=await cloudinary.uploader.upload(req.file.path,{
            folder:'Form'
        })
        const user= await User.create({
            name,
            email,
            phone,
            image:result.secure_url,
            public_id:result.public_id

        })
        res.status(201).json({message:"User created Succesfully",user})
    }catch(error){
        console.log(error)
        res.status(500).json({message:"Server error" })
    }
}