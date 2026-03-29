const userModel=require('../models/user.model')
const foodPartnerModel=require('../models/foodpartner.model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');


async function registerUser(req,res){

    const {fullName,email,password}=req.body;

    const emailExists=await userModel.findOne({email})

    if(emailExists){
        return res.status(400).json({
            message:"User Already exists"
        })
    }

    const hashPassword=await bcrypt.hash(password,10);

    let user=await userModel.create({
        fullName,
        email,
        password:hashPassword,
    })

    const token=jwt.sign({id:user._id},process.env.JWT_SECRET);

    res.cookie("token",token);
    res.status(201).json({
        message:"User registered Successfully",
        id:user._id,
        email:user.email,
        fullName:user.fullName,
    })
}

async function loginUser(req,res){
   const {email,password}=req.body;

     if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

     const isPassword = await bcrypt.compare(password, user.password);

     if(!isPassword){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    let token=jwt.sign({id:user._id},process.env.JWT_SECRET)
    res.cookie("token",token);

    res.status(200).json({
        message:"User logged in successfully",
        user:{
            id:user._id,
            fullName:user.fullName,
            email:user.email
        }
    })
}

function logout(req,res){
    res.clearCookie("token");
    res.status(200).json({message:"User logout successfully"});
}

async function registerFoodPartner(req,res){
    console.log(req.body)
    const {email,name,password,phone,address,contactName}=req.body;

    const isAlreadyExists=await foodPartnerModel.findOne({email})

    if(isAlreadyExists){
        return res.status(400).json({
            message:"Email already registered"
        })
    }

    const hashPassword=await bcrypt.hash(password,10);

    const foodpartner=await foodPartnerModel.create({
        email,
        name,
        phone,
        contactName,
        address,
        password:hashPassword

    })

    let token=jwt.sign({id:foodpartner._id},process.env.JWT_SECRET)

    res.cookie("token",token);


    res.status(201).json({
        message:"Food Partner registered successfully",
        foodpartner:{
            _id:foodpartner._id,
            email:foodpartner.email,
            name:foodpartner.name
        }
    })
}

async function loginFoodPartner(req,res){
    const {email,password}=req.body;

     if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user=await foodPartnerModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

     const isPassword = await bcrypt.compare(password, user.password);

     if(!isPassword){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    let token=jwt.sign({id:user._id},process.env.JWT_SECRET)
    res.cookie("token",token);

    res.status(200).json({
        message:"User logged in successfully",
        foodPartnerModel:{
            id:user._id,
            fullName:user.name,
            email:user.email
        }
    })
}

function logoutFoodPartner(req,res){
    res.clearCookie("token");
    res.status(200).json({message:"User logout successfully"});
}

module.exports={registerUser,loginUser,logout,registerFoodPartner,loginFoodPartner,logoutFoodPartner} 