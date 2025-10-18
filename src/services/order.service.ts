export class OrderService {
    createOrder(productId: string, quantity: number) {
        const orderId = `ORD-${Math.floor(Math.random() * 10000)}`;
        return { orderId, productId, quantity, status: 'created' };
    }
}