import { Router, Request, Response } from "express";
import { Container } from "../utils/container";
import { ProductService } from "../services/product.service";

const router = Router();

router.post("/add-product", (req: Request, res: Response) => {
    const productService = Container.resolve<ProductService>("productService");
    const {id, name, price} = req.body;
    const newProduct = productService.addProduct({id, name, price});
    res.json({ success: true, message: "Product added successfully", product: newProduct });
});

export default router;