
const formSchema=require('../models/formModel')
const cloudinary=require('../config/cloudinaryA')

const form =async(req,res)=>{
    try {
        const {name,email,age,phone,gender,father}=req.body
        
       if(!req.file){

           return res.status(400).json({message:"Please image upload"})
        }
        const image= await cloudinary.uploader.upload(req.file.path,{
            folder:"Form"
        })
        
        const formdata= await formSchema.create({
            name,
            email,
            age,
            phone,
            gender,
            father,
            image:image.secure_url,
            public_id:image.public_id
        })
        res.status(201).json({message:"User create succesfully" ,formdata})
        
    } catch (error) {
        res.status(500).json({message:"Server error", error})
     console.log(error);
     
    }
}
module.exports={form}