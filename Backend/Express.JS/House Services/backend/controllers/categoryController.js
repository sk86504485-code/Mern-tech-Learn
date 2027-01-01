const Catagory=require('../Models/categoryModel')
const cloudinary=require('../config/cloudinary')
const jwt=require('jsonwebtoken')

const createCategory= async(req,res)=>{
    try {
        const result= await cloudinary.uploader.upload(req.file.path,
            {
                folder:'category'
            }
        )
        const cetegory= await Catagory.create({
            name:req.body.name,
            des:req.body.des,
            image:result.secure_url,
            public_id:result.public_id
        })
        res.status(200).json({message:"category create successfully"})
    } catch (error) {

        console.log(error)
        res.status(500).json({message:"server error",error})
    }
}

const getAllCategory=async(req,res)=>{
    try {
        const category=await Catagory.find()
        res.status(200).json({message:"All Category",category})
        
    } catch (error) {
        res.status(500).json({message:"server error",error})
        
    }
}
const updateCategory=async(req,res)=>{
    try {
        const data=await Catagory.findById(req.params.id)
        if(!data){
            return res.status(404).json({message:"Category not found"})
        }
        let {name, des}=req.body
        if(req.file){
            await cloudinary.uploader.destroy(data.public_id)
            const result =await cloudinary.uploader.upload(req.file.path,
                {
                    folder:'category'
                }
            )
            data.name=name || data.name,
            data.des=des || data.des,
            data.image=result.secure_url,
            data.public_id=result.public_id
            await data.save()
            res.status(200).json({message:"category Updated successfully",data})
        }
        data.name=name || data.name,
        data.das=des||data.des
        await data.save()
        res.status(200).json({message:"category name and description upadate "})
        
    } catch (error) {

        res.status(500).json({message:"server Error" ,error})
        
    }
}
const deleteCategory=async(req,res)=>{
    try {
        
        const data= await Catagory.findById(req.params.id)

        if(!data){
            return res.status(404).json({message:"Category not Found"})
        }
        await cloudinary.uploader.destroy(data.public_id)
        await Catagory.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"Category Deleted successfully"})
        
    } catch (error) {
        res.status(500).json({message:"Server Error ",error})
        console.log(error)
        
    }
}






module.exports={createCategory,deleteCategory,getAllCategory,updateCategory}