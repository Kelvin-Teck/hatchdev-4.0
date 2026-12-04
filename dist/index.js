import express from "express";
import { logger } from "./middlewares/index.js";
import { sequelize } from "./config/db.js";
import productRoutes from "./routes/product.js";
const app = express();
app.use(express.json());
app.use(logger);
app.use("/api/", productRoutes);
app.listen(5000, async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        console.log("Database connection successfully established");
    }
    catch (error) {
        console.log("There was an error connecting to the database" + error.message);
    }
    console.log("server is running");
});
//# sourceMappingURL=index.js.map