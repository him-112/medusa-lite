export class ProductService {
    private products = [
        {
            id: 'p1',
            name: 'T-Shirt',
            price: 100
        },
        {
            id: 'p2',
            name: 'Shoes',
            price: 200
        }
    ];

    listProducts() {
        return this.products;
    }

    getProduct(id: string) {
        return this.products.find(product => product.id === id);
    }

    addProduct(product: { id: string; name: string; price: number }) {
        this.products.push(product);
        return product;
    }
}