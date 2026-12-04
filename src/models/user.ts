import { Sequelize, DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
    },
    phoneNumber: {
        type: DataTypes.STRING,
    allowNull: false    
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
    tableName: 'users',
    timestamps: true
});

export default User
