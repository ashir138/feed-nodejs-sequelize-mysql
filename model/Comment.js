const {DataTypes, Model} = require('sequelize');
const sequelize = require('../db/db');

class Comment extends Model {};

module.exports = (sequelize) => {
    Comment.init(
        {
            id:{
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },
            body:{
                type: DataTypes.TEXT,
                allowNull: false
            }
        },{sequelize, modelName: 'comment'}
    );
    return Comment
}