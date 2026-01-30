import { Router } from "express";
import { products } from "../constants/products.js";

const router = Router();

router.get('/getProducts',(req,res)=>{
    res.json(products);
})

export default router;