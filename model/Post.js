const {DataTypes, Model} = require('sequelize');
const sequelize = require('../db/db');

class Post extends Model {};

module.exports = (sequelize) => {
    Post.init(
        {
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },
            title:{
                type: DataTypes.STRING(200),
                allowNull: false
            },
            body:{
                type: DataTypes.TEXT,
                allowNull: false
            }
        },
        {sequelize, modelName: 'post'}
    );
    return Post;
};