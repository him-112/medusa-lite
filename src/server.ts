import express from "express";
import bodyParser from "body-parser";
import storeRoutes from "./routes/store.routes";
import adminRoutes from "./routes/admin.routes";
import {Container} from "./utils/container";
import { ProductService } from "./services/product.service";
import { OrderService } from "./services/order.service";

const app = express();
app.use(bodyParser.json());

Container.register("productService", new ProductService());
Container.register("orderService", new OrderService());

app.use("/store", storeRoutes);
app.use("/admin", adminRoutes);

app.listen(3700, () => {
    console.log("Medusa-lite server running on port 3700");
});