import { Sequelize } from "sequelize";
export const sequelize = new Sequelize("hatchdev-4", "postgres", "1234567890", {
    host: "localhost",
    dialect: "postgres",
    port: 5433,
});
//# sourceMappingURL=db.js.map