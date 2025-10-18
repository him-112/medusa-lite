import { Router, Request, Response } from 'express';
import { Container } from '../utils/container';
import { checkoutWorkflow } from '../workflows/checkout.workflow';
import { ProductService } from '../services/product.service';

const router = Router();

router.get("/products", (req: Request, res: Response) => {
    const productService = Container.resolve<ProductService>("productService");
    const products = productService.listProducts();
    res.json(products);
});

router.post("/checkout", async (req: Request, res: Response) => {
    try {
        const { productId, quantity } = req.body;
        const result = await checkoutWorkflow(productId, quantity);
        res.json({ success: true, result });
    } catch (error) {
        res.status(400).json({ success: false, message: (error as Error).message });
    }
});

export default router;