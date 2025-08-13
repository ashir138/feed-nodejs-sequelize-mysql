const {DataTypes, Model} = require('sequelize');
const sequelize = require('../db/db');

class User extends Model {};

module.exports = (sequelize) => {
    User.init({
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(200),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        role:{
            type: DataTypes.ENUM('admin', 'user'),
            defaultValue: 'user',
            
        }
    }, {sequelize, modelName : 'user'})
    return User;
};