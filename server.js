const express=require("express");
const app=express();
app.use(express.json());
const student=[];

app.get("/teacher",(req,res)=>{
    res.status(200).json({
        message:"get data successfully",
        student,
    })
})
app.listen(2000,()=>{
    console.log("pankaj kumar");
})