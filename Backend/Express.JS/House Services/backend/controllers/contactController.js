const Contact =require('../Models/contactModel')


const ContactCreate=async(req,res)=>{
    const data=req.body
     try {
        if(!data.subject && ! !data.message){
            return res.status(204).json({message:" Add Subject and Message"})
        }
        const create= await Contact.create({
            name:data.name,
            email:data.email,
            phone:data.phone,
            subject:data.subject,
            message:data.message
        })
        res.status(201).json({message:" contect message send successfully"})
        
     } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server Error"})
     }
}
const GetAll=async(req,res)=>{
    try {
        const contact= await Contact.find()
        res.status(200).json({message:"Data found contact", contact})
        
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const updateStatus=async(req,res)=>{
     
     const {status}=req.body;
    try {
        const update= await Contact.findById(req.params.id)
        if(!update){
            return res.status(404).json({message:"unauthariserd user"})
        }
        update.status=status;
           await  update.save()
           res.status(200).json({message:"update successfully"})
        
        
    } catch (error) {
        res.status(500).json({message:"server error"})
    }
}


module.exports={ContactCreate,GetAll,updateStatus}