import { products } from "../constants/products.js";

//getting the products

export const getProducts = (req,res)=>{
    res.json({products:products});
};

// add a product

export const addProduct = (req,res)=>{
    const {productId,productName,description,Stock} = req.body;// data we are passing in our req will be present in req.body. We have to convert the data we are passing to js object to be avilable in req.body. for that use(express.json())
    products.push({productId,productName,description,Stock});
    res.status(201).json({message:"Product added successfully",products:products})
}