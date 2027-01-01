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
exports.getAllUser=async(req,res)=>{
    try {
        const user=await User.find()
        res.status(200).json({message:"All Users",user})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:" server error", error})
        
    }
}
exports.deleteUser=async(req,res)=>{
    try {
        const id=req.params.id
        const deleteUser= await User.findById(id)
        if(!deleteUser){
            res.status(404).json({message: "User not found"})
        }
        await cloudinary.uploader.destroy(deleteUser.public_id)
        await User.findByIdAndDelete(id)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server Error" })
        
    }
}
exports.updateUser=async(req,res)=>{
   try {
     const id=req.params.id
     const {name,email,phone}=req.body
     const user= await User.findById(id)
     if(!user){
 return res.status(404).json({message:"User not found"})
    }
    user.name=name,
    user.email=email,
    user.phone=phone
    if(req.file){
        console.log("image")
        await cloudinary.uploader.destroy(user.public_id)
        const result =await cloudinary.uploader.upload(req.file.path,
            {
                folder:"Users"
            })
            user.image=result.secure_url
            user.public_id=result.public_id
            
            
        }
        
        await user.save()
        res.status(200).json({message:"User Update successfully" ,user})
   } catch (error) {
    console.log(error)
    res.status(500).json({message:"server error"})
    
   }
    
}