const {DataTypes, Model} = require('sequelize');
const sequelize = require('../db/db');

class Profile extends Model {};

module.exports = (sequelize) => {
    Profile.init(
        {
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },
            bio: DataTypes.TEXT,
            avatar: DataTypes.STRING
        },
        {sequelize, modelName: 'profile'}
    )
    return Profile;
};