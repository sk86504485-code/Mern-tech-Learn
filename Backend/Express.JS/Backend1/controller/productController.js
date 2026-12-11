const productSchema= require('../models/productModel')

const createProduct=async(req, res)=>{
    try {
        const {name,discription, price,catagory,brand, stock, rating, isAvailable}=req.body
        const product= await new productSchema({
            name,
            discription,
            price,
            catagory,
            brand,
            stock,
            rating,
           
        }).save()
         res.status(201).json({message:"Product add successfully"})
        
    } catch (error) {
        console.log(error);
        
    }
}
module.exports={createProduct}