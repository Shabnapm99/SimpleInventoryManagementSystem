import { Router } from "express";
import { addProduct, deleteProduct, getProducts, updateProduct } from "../controllers/productController.js";

const router = Router();

router.get('/getProducts',getProducts);
router.post('/addProduct',addProduct);
router.delete('/deleteProduct/:id',deleteProduct);
router.put('/updateProduct/:id',updateProduct);

export default router;