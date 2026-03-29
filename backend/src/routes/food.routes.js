const express=require('express')
const router=express.Router();
const authMiddleware=require('../middleware/auth.middleware')
const foodcontroller=require('../controllers/food.controller')
const multer=require('multer');

const upload=multer({
    storage:multer.memoryStorage(),
})


router.post('/',authMiddleware.authFoodPartnerMiddleware,upload.single("video"), foodcontroller.createFood)
router.get('/',authMiddleware.authUserMiddleware,foodcontroller.getFoodItem);
router.post('/like',authMiddleware.authUserMiddleware,foodcontroller.likeFood)
router.post('/save',authMiddleware.authUserMiddleware,foodcontroller.saveFood)
router.get('/save',authMiddleware.authUserMiddleware,foodcontroller.getSaveFood)

module.exports=router; 