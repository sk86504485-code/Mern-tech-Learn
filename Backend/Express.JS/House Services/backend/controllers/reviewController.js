const Reviews=require('../Models/reviewModel');



const createReview=async(req,res)=>{
    try {
        const data= req.body;
        console.log(data)
        if(!data.name || !data.rating ||!data.review){
            return res.status(400).json({message:"Name/Retting/Review missing"})
        }
        const create= await Reviews.create({
            name:data.name,
            rating:data.rating,
            review:data.review
        })
        res.status(201).json({message:"Review createsd successfully",create})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server error"})
    }
}
const getAll=async(req,res)=>{
    try {
        const reviews= await Reviews.find({status:"Approved"})
        res.status(200).json({message:"Data found seccessfully",reviews})
        
    } catch (error) {
        res.status(500).json({message:"server error"})
        
    }
}
const getAllAdmin=async(req,res)=>{
    try {
        const reviews= await Reviews.find({status:["Pending","Rejected"]})
        res.status(200).json({message:"Data found seccessfully",reviews})
        
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const updateReview=async(req,res)=>{
    const { status}=req.body
    try {
        const data= await Reviews.findById(req.params.id)
        if(!data){
            return res.status(404).json({message:"Review not found"})
        }
        data.status=status
        await data.save()
        res.status(200).json({message:"Status update successfully"})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server error"})
    }
}
const deleteReview=async(req,res)=>{
    try {
         await Reviews.findByIdAndDelete(req.params.id)
         res.status(200).json("Review delete Successfully")
        
    } catch (error) {
        res.status(500).json({message:"server Error"})
    }
}

module.exports={createReview , getAll,getAllAdmin ,updateReview,deleteReview } 