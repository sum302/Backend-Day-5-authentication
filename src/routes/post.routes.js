const express=require('express');
const jwt=require("jsonwebtoken");
const router=express.Router();
const UserModel=require("../models/user.model")




router.post("/create",async (req,res)=>{
    const token=req.cookies.token;
    if(!token){
    return res.status(401).json({
        message:"Unauthorized"

    })
    }
    try{
    const decoded=Jwt.verify(token,process.env.JWT_SECRET)
const user=await userModel.findOne({
    _id:decoded.id
})
    console.log(user)
}
    catch(err){
        return res.status(401).json({
            message:"Token is invalid"
        })
    }


    res.send("post created successfully")
})

module.exports=router;