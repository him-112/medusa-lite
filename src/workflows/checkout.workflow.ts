import {ProductService} from '../services/product.service';
import {OrderService} from '../services/order.service';
import {Container} from '../utils/container';

export async function checkoutWorkflow(productId: string, quantity: number) {
    const productService = Container.resolve<ProductService>("productService");
    const orderService = Container.resolve<OrderService>("orderService");

    const product = productService.getProduct(productId);
    if (!product) {
        throw new Error('Product not found');
    }

    const order = orderService.createOrder(productId, quantity);
    return {...order, total: product.price * quantity};
}