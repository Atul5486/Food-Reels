const express=require('express')
const authmiddleware=require('../middleware/auth.middleware');
const { getFoodPartnerByID } = require('../controllers/foodPartner.controller');

const router=express.Router();

router.get("/:id",authmiddleware.authUserMiddleware,getFoodPartnerByID);

module.exports=router;