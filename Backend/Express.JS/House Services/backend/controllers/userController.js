const User= require('../Models/UserModel')
const jwt = require('jsonwebtoken')
const nodemailer =require('nodemailer')
const transport=require('../config/nodemailer')
const Otps=require('../Models/otpModel')

const createUser=async(req,res)=>{
    try {
         const {name,email,password,gender,role,phone}=req.body
         if(!name||!email||!password){
            res.status(400).json({message:"Please Enter name,email & Password "})
         }
         const user =await User.create({
            name,
            email,
            password,
            gender,
            role,
            phone
         })
         res.status(201).json({message:"Account created successfully"})
    } catch (error) {
        res.status(500).json({mesage:'Server Error'})
    }
}

const getAllUser=async(req,res)=>{
    try {
        const users=await User.find()
        res.status(200).json({message:"User Found",users})
        
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}
const getSingleUser=async(req,res)=>{
    try {
        const user=await User.findById(req.params.id)
         res.status(200).json({message:"User found" ,users})
    } catch (error) {
        res.status(500).json({mesage:'Server Error'})
    }
}
const deleteUser=async(req,res)=>{
    try {
        const user=await User.findById(req.params.id)
        await user.remove()
        res.status(200).json({message:"Delete User "})
    } catch (error) {
        res.status(500).jsson({message:" Internal Server Error"})
    }
}
 const  updateUser=async(req,res)=>{
    try {
        const {name,email,phone,password}=req.body
        const user=await User.findById(req.params.id)
        user.name=name||user.name
        user.email=email||user.email
        user.phone=phone||user.phone
        user.password=password||user.password

        await user.save()
    } catch (error) {
    
        res.status(500).json({message:"Server Error"})
    }
 }
 const loginUser=async(req,res)=>{
    try {
        const {email ,password,role}=req.body
        if(!email|| !password){
             return res.status(400).json({message:" Please Enter email"})

        }
        const user= await User.findOne({email})
        if(!user){
           return  res.status(404).json({message:"user not Registerd"})
        }
        if(user.password===password&& user.role===role){

            const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1d'})
            return res.status(200).json({message:"User Login Succefully",token})
        }
        return res.status(401).json({message:"Invalid email or password"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server error"})
    }
}

const sendOtp=async(req,res)=>{
    const {email}=req.body
    if(!email){
        return res.status(403).json({message:"please input email"})
    }
{/*const userEmail= await User.findOne({email})
    if(!userEmail){
        return res.status(404).json({message:`User Note registard contact admin`})
    }*/}
    await Otps.deleteMany({email})

    const otp= Math.floor(100000+ Math.random()*900000)

    
    try {
        const otpInfo=await transport.sendMail({
            from:'sk86504485@gmail.com',
            to: email,
            subject:"HomeService Otp",
            text:`home sevice otp ${otp} and your emai ${email}`
        })
        await Otps.create({email,otp})
        res.status(200).json("message successfully send")
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server error" ,error})
        
    }
}
const verifyOtp=async( req,res)=>{
   try {
     const { email ,otp}=req.body
     const userEmail= await User.findOne({email})
    const validOtp= await Otps.findOne({email,otp})
    if(!validOtp){
        return res.status(400).json({message:"Invalid/ Expire otp"})
        
    }
    await Otps.deleteOne({email,otp})
    const token = jwt.sign({isLoggedIn:true},process.env.JWT_SECRET,{expiresIn:'2d'}) 
    res.status(200).json({message:"Otp Verified",token})
    
   } catch (error) {
    console.log(error)
     res.status(500).json({message:"Server Error"})
   }
}
module.exports={createUser, getAllUser,getSingleUser,deleteUser,updateUser,loginUser,sendOtp ,verifyOtp}

