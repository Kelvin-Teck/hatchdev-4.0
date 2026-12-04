import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';
const Product = sequelize.define("Product", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    price: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        defaultValue: 0.0,
    },
    discountPrice: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    sku: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    rating: {
        type: DataTypes.DECIMAL,
        allowNull: true,
    },
    reviews: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    images: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
    },
    colors: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
    },
    isFeatured: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
    isAvailable: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    }
}, {
    tableName: "products",
    timestamps: true
});
export default Product;
//# sourceMappingURL=product.js.map