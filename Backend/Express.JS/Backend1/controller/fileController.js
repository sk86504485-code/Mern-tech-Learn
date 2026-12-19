const Filesystem= require('../models/fileModel')


const filesystem=async( req,res)=>{
    try {
        const images=req.files.map(file=>file.filename)
        const fileproduct= await Filesystem.create({
            title:req.body.title,
            description:req.body.description,
            price:req.body.price,
            images:images
        })
        console.log(images);
        
        res.status(201).json({meaage:"product create succesfully",fileproduct})
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:error.message})
        
    }
}

const gitFile=async(req,res)=>{
    try{
        const fileproduct= await Filesystem.find()
        res.status(200).json({message :"product found",fileproduct})

    }catch(error){
        res.status(500).json({message: "server error",error})
    }
}
const gitSingleproduct=async(req,res)=>{
    try{
        const {id}=req.params
        const fileSingleProduct=await Filesystem.findById(id)
        if(!fileSingleProduct){
            res.status(404).json({message:"product not found by server"})
        }
        res.status(200).json({message:"product found",fileSingleProduct})

    }catch(error){
        console.log(error)
        res.status(500).json({message:"server error",error})
    }
}
module.exports={filesystem,gitFile,gitSingleproduct}