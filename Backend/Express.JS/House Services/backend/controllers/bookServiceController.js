const Book = require('../Models/bookservice')
const Cloudinay = require('../config/cloudinary')

const bookServiceCreate = async (req, res) => {
    try {
        const data = req.body
        if (!data.name || !data.phone || !data.service || !data.email) {
            return res.status(404).json({ message: "Please enter details" })
        }

        const bookingData = {
            service: data.service,
            date: data.date,
            time: data.time,
            duretion: data.duretion,
            pricingType: data.priceType,
            budget: data.budget,
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address,
            city: data.city,
            state: data.state,
            landmark: data.landmark,
            pincode: data.pincode
        }

      /*  if (req.files && req.files.length > 0) {
            const results = await Promise.all(
                req.files.map(file =>
                    Cloudinay.uploader.upload(file.path, { folder: 'bookService', resource_type: 'auto' })
                )
            )
            bookingData.problemfile = results.map(r => r.secure_url)
            bookingData.public_ids = results.map(r => r.public_id)
        }*/

        const bookService = await Book.create(bookingData)
        return res.status(201).json({ message: "Order Placed",bookService })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" })
    }
}
const bookGetAll= async(req,res)=>{
    try {
        const data= await Book.find();
        if(!data){
            return res.status(404).json({message:"data note found"})
        }
        res.status(200).json({message:" Total Oder found ",data})
        
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}
const updateStatus= async(req,res)=>{
    try {
        const data = await Book.findById(req.params.id)
        if(!data){
            return res.status(404).json({message :" Not found"})
        }
        data.status = req.body.status
        await data.save()
        res.status(200).json({message:"Status updated "})
        
    } catch (error) {
        console.log(error);
        console.log(error)
         res.status(500).json({message:"Server Error"})
    }
}
module.exports = { bookServiceCreate ,bookGetAll,updateStatus}
