const { json } = require('express');
const foodModel=require('../models/foodpartner.model');
const userModel=require('../models/user.model')
const jwt=require('jsonwebtoken');
async function authFoodPartnerMiddleware(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Please Login first"
        })
    }
    try{
    let decode=jwt.verify(token,process.env.JWT_SECRET);

    let foodPartner=await foodModel.findById(decode.id);
    req.foodPartner=foodPartner;
    next();
    }catch(err){
        res.status(401).json({
            message:"Invalid token"
        })
    }
}

async function authUserMiddleware(req,res,next){
    let token=req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Please Login first"
        })
    }
    try{
        let decode=jwt.verify(token,process.env.JWT_SECRET)

        let user =await userModel.findById(decode.id)

        req.user=user;
        next();

    }catch(error){
        res.status(401).json({
            message:"Invalid token"
        })
    }
    
}
module.exports={
    authFoodPartnerMiddleware,
    authUserMiddleware
}