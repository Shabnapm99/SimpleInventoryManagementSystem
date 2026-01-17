import express from 'express';

const app = express();

app.get('/',(req,res)=>{
    res.json("Inventory API is Running");

});

app.get('/health',(req,res)=>{

});

app.listen(3000,()=>console.log("Server is running at port http://localhost:3000"));