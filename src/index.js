import express from 'express';

const app = express();

//Middleware

app.use((req,res,next)=>{
    console.log(`The request method is "${req.method}", and the url is "${req.url}"`);//Log request method and URL
    next();//if we didn't call next here the request will stop here, we dont get the response
})

app.get('/',(req,res)=>{
    res.send("Inventory API is Running");
});

app.get('/health',(req,res)=>{

});

app.listen(3000,()=>console.log("Server is running at port http://localhost:3000"));