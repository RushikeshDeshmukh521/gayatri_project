const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    category: {
        type: DataTypes.ENUM('Cake', 'Pastry', 'Brownie', 'Savoury', 'Gifting'),
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    weight: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image_url: {
        type: DataTypes.STRING,
        allowNull: false
    },
    dietary_type: {
        type: DataTypes.ENUM('Veg', 'Non-Veg', 'Eggless'),
        allowNull: false
    },
    is_bestseller: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

module.exports = Product;
