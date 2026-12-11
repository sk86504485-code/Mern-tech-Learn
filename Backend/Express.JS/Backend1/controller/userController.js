const User= require('../models/userModel')
const jwt=require('jsonwebtoken')

const createUser=async (req,res)=>{
    try {
        const { name, email ,password,phone}=req.body

        const user= await new User({
            name,
            email,
            password,
            phone
        }).save()

        res.status(201).json({
            message:"User create successfully"
        })
      /*const user= await User.create({
            name,
            email,
            password,
            phone
        })*/
        
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"Server Error ",error})
        
    }
}

const loginUser=async(req,res)=>{
    try {
        const {email, password}=req.body
        const user= await User.findOne({email})
        console.log(user);
        if(user){
            if(user.password==password){

                let token =jwt.sign(
                    {id:user._id},
                    "iweoqundfiouvtlksjr94w8590iumposid",
                    {expiresIn:'7D'}
                )
                res.status(200).json({
                    message:"login successfully",user,token
                })
            }else{
                res.status(401).json({
                    message:"Invailid Email and password"
                })
            }
        }
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server error",error})
        
    }
}
const getSingleUser=async(req,res)=>{
    try {
        const user= await User.findById(req.user.id)
        res.status(200).json({
            message:"User find",user
        })
    } catch (error) {
        res.status(500).json({
            message:"server error",error
        })
    }
}

const updateUser=async(req,res)=>{
    try {
        const id= req.user.id
        const{ name, email, phone}=req.body
        const updatedUser=await User.findByIdAndUpdate(
            id,
            {name,email,phone},
            {new:true}
        )
        res.status(202).json({
            message:" data updated successfully" ,updatedUser
        })

        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Server error",error})
        
    }
}
const Userdelete=async()=>{
    try {
        const  res= await User.findByIdAndDelete(req.user.id)
        res.status(200).json({meaage:"Deleted"})
        
    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            message:"server error",error
        })
        
    }
}

module.exports={createUser,loginUser,getSingleUser,updateUser , Userdelete}