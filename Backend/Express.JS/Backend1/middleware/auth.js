const jwt= require('jsonwebtoken')

const auth =async(req,res,next)=>{
    try {
        const token =req.headers.authorization
        if(!token){
            return res.status(401).json({message:"Unauthorized"})
        }
        const decoded=jwt.verify(token,"iweoqundfiouvtlksjr94w8590iumposid")
        req.user=decoded
        next()
        
    } catch (error) {
 console.log(error)        
    }
}
module.exports=auth;