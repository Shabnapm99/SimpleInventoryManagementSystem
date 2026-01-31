import { products } from "../constants/products.js";

//Get the products

export const getProducts = (req,res)=>{
    res.json({products:products});
};

// Add a product

export const addProduct = (req,res)=>{
    const {productId,productName,description,Stock} = req.body;// data we are passing in our req will be present in req.body. We have to convert the data we are passing to js object to be avilable in req.body. for that use(express.json())
    products.push({productId,productName,description,Stock});
    res.status(201).json({message:"Product added successfully",products:products})
};

//Delete a product

export const deleteProduct = (req,res)=>{
    let id = Number(req.params.id);
    let productToUpdate = products.find((product)=>product.productId === id);//find the product to update
    if(!productToUpdate) res.status(404).send("Product Not Found");//if couldn't find the requested product return page not found
    

};

//Update a product

export const updateProduct = (req,res)=>{
    let id = Number(req.params.id);
    let {description} = req.body;
    let productToUpdate = products.find((product)=>product.productId === id);//find the product to update
    if(!productToUpdate) res.status(404).send("Product Not Found");//if couldn't find the requested product return page not found
    if(description){
        productToUpdate.description = description;//if description is present, change the description of product with the description we get in req.body
    }
    res.json({message:"Product updated successfully",updatedProduct:productToUpdate})
};