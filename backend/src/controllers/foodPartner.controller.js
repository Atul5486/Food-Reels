const foodPartnerModel =require('../models/foodpartner.model');
const foodModel =require('../models/food.model')
async function getFoodPartnerByID(req,res){
    const id=req.params.id;
    const foodPartner=await foodPartnerModel.findById(id);
    const foodItems=await foodModel.find({foodPartner:id})
    if(!foodPartner){
       return res.status(404).json({
            message:"Food Partner Not found"
        })
    }   

    res.status(200).json({
        message:"Food partner recived successfully",
        foodPartner:{
            ...foodPartner.toObject(),
            foodItems
        }
    })
}

module.exports={
    getFoodPartnerByID
}