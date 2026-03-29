const express =require('express');
const cookieParser=require('cookie-parser')
const authRouter=require('./routes/auth.routes')
const foodRouter=require('./routes/food.routes')
const foodPartnerRouter=require('./routes/food-partner.routes')
const cors=require('cors')
const app=express();


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); 


app.get('/',(req,res)=>{
    res.send("Hello World");
})

app.use("/api/auth",authRouter);
app.use("/api/food",foodRouter)
app.use("/api/food-partner",foodPartnerRouter);

module.exports=app;