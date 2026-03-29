const foodModel=require("../models/food.model")
const likeModel=require('../models/like.model')
const saveModel=require('../models/save.model')
const storage=require('../services/storage.service')
const {v4:uuid} =require('uuid');

async function createFood(req,res){
        const fileUploadResult=await storage.uploadFile(req.file.buffer,uuid());
        const foodItem=await foodModel.create({
            name:req.body.name,
            description:req.body.desc,
            video:fileUploadResult.url,
            foodpartner:req.foodPartner._id
    })
    res.status(201).json({
        message:"Food Created successfully",
        food:foodItem
    })
}
async function getFoodItem(req,res){
    let foodItem=await foodModel.find({})
    console.log(foodItem);
    res.status(200).json({
        message:"Food item  fetched Successfully",
        foodItem
    })
} 
async function likeFood(req,res){
    const {foodId}=req.body
    const user=req.user;
    console.log(user)
    const isAlreadyLiked=await likeModel.findOne({
        user:req.user._id,
        food:foodId
    })

    if(isAlreadyLiked){
        await likeModel.findOneAndDelete({
            user:req.user._id,
        food:foodId
        })
        await foodModel.findByIdAndUpdate(foodId,{
             $inc:{likeCount:-1}
        })
        return res.status(200).json({
            message:"Food unliked Successfully"
        })
    }

    const like= await likeModel.create({
        user:req.user._id,
        food:foodId
    })
    await foodModel.findByIdAndUpdate(foodId,{
            $inc:{likeCount:1}
        })
    res.status(200).json({
        message:"Food Liked Successfully",
        like
    })
}
async function saveFood(req,res){
    const {foodId}=req.body;
    const user=req.user;
    const isAlreadySaved=await saveModel.findOne({food:foodId,user:user._id})
    console.log("Already Saved",isAlreadySaved)

    if(isAlreadySaved){
        await saveModel.deleteOne({
            food:foodId,
            user:user._id
        })
        await foodModel.findByIdAndUpdate(foodId,{
            $inc:{saveCount:-1}
        })
        return res.status(200).json({
            message:"Food Unsaved Successfully"
        })
    }

    const save=await saveModel.create({
        food:foodId,
        user:user._id
    })

    await foodModel.findByIdAndUpdate(foodId,{
            $inc:{saveCount:1}
        })
    res.status(200).json({
        message:"Food saved successfully",
        save
    })
} 
async function getSaveFood(req,res){
    const user=req.user;
   const saveFood= await saveModel.find({user:user._id}).populate('food')
    if(!saveFood || saveFood.length==0){
        return res.status(404).json({
            message:"No saved Food found"
        })
    }
    res.status(200).json({
        message:"Save Food Retrive Successfully",
        saveFood
    })
}

module.exports={
    createFood,
    getFoodItem,
    likeFood,
    saveFood,
    getSaveFood
}  