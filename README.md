# Medusa Lite

A lightweight e-commerce backend built with Node.js, TypeScript, and Express. This project implements a simplified version of Medusa.js with dependency injection, service architecture, and RESTful APIs.

## 🚀 Features

- **Dependency Injection Container**: Centralized service management
- **Service Architecture**: Modular and maintainable code structure
- **RESTful APIs**: Clean API endpoints for admin and store operations
- **TypeScript**: Full type safety and better development experience
- **Express.js**: Fast and minimal web framework

## 📁 Project Structure

```
src/
├── routes/
│   ├── admin.routes.ts      # Admin API endpoints
│   └── store.routes.ts      # Store API endpoints
├── services/
│   ├── product.service.ts   # Product management service
│   └── order.service.ts     # Order management service
├── workflows/
│   └── checkout.workflow.ts # Checkout process workflow
├── utils/
│   └── container.ts         # Dependency injection container
└── server.ts                # Main server file
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medusa-lite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx ts-node src/server.ts
   ```

The server will start on `http://localhost:3700`

## 📚 API Endpoints

### Admin Routes (`/admin`)

#### Add Product
```bash
POST /admin/add-product
Content-Type: application/json

{
  "id": "p3",
  "name": "Laptop",
  "price": 1500
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product added successfully",
  "product": {
    "id": "p3",
    "name": "Laptop",
    "price": 1500
  }
}
```

### Store Routes (`/store`)

#### Get All Products
```bash
GET /store/products
```

#### Get Product by ID
```bash
GET /store/products/:id
```

## 🧪 Testing with cURL

### Add a new product:
```bash
curl -X POST http://localhost:3700/admin/add-product \
  -H "Content-Type: application/json" \
  -d '{
    "id": "p4",
    "name": "Headphones",
    "price": 250
  }'
```

### Get all products:
```bash
curl http://localhost:3700/store/products
```

### Get a specific product:
```bash
curl http://localhost:3700/store/products/p1
```

## 🏗️ Architecture

### Dependency Injection Container

The project uses a custom dependency injection container (`src/utils/container.ts`) that allows:

- **Service Registration**: Register services with unique names
- **Service Resolution**: Retrieve services by name with type safety
- **Centralized Management**: All services managed in one place

**Example:**
```typescript
// Register services
Container.register("productService", new ProductService());
Container.register("orderService", new OrderService());

// Resolve services
const productService = Container.resolve<ProductService>("productService");
```

### Service Layer

Services encapsulate business logic and data management:

- **ProductService**: Manages product data and operations
- **OrderService**: Handles order processing and management

### Route Layer

Routes handle HTTP requests and delegate to appropriate services:

- **Admin Routes**: Administrative operations (add products, manage inventory)
- **Store Routes**: Customer-facing operations (browse products, place orders)

## 🛠️ Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Available Scripts

```bash
# Start development server
npx ts-node src/server.ts

# Build TypeScript (if build script is added)
npm run build

# Run tests (if test script is added)
npm test
```

### Adding New Services

1. Create a new service class in `src/services/`
2. Register it in `src/server.ts`:
   ```typescript
   Container.register("yourService", new YourService());
   ```
3. Resolve it in your routes:
   ```typescript
   const yourService = Container.resolve<YourService>("yourService");
   ```

### Adding New Routes

1. Create route handlers in `src/routes/`
2. Import and use in `src/server.ts`:
   ```typescript
   app.use("/your-route", yourRoutes);
   ```

## 📝 Default Products

The system comes with pre-loaded products:

- **T-Shirt** (ID: p1) - $100
- **Shoes** (ID: p2) - $200

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Medusa.js](https://medusajs.com/) architecture
- Built with [Express.js](https://expressjs.com/)
- TypeScript for type safety
