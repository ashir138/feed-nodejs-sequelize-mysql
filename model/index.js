const sequelize = require('../db/db')

const User = require('./User')(sequelize);
const Profile = require('./Profile')(sequelize);
const Post = require('./Post')(sequelize);
const Comment = require('./Comment')(sequelize);

User.hasOne(Profile, {
    foreignKey: {name: 'user_id' , allowNull: false},
    as: 'profile',
    onDelete: 'CASCADE'
});
Profile.belongsTo(User, {foreignKey: 'user_id', as: 'user'});

User.hasMany(Post, {
    foreignKey: {name: 'user_id', allowNull:false},
    as: 'posts',
    onDelete: 'CASCADE'
})
Post.belongsTo(User, {foreignKey: 'user_id', as: 'author'});

Post.hasMany(Comment, {
    foreignKey: {name: 'post_id', allowNull: false},
    as: 'comments',
    onDelete: 'CASCADE'
})
Comment.belongsTo(Post, {foreignKey: 'post_id', as: 'post'});

User.hasMany(Comment, {
    foreignKey: {name: 'user_id', allowNull: false},
    as: 'comments',
    onDelete: 'CASCADE'
});
Comment.belongsTo(User, {foreignKey: 'user_id', as: 'commenter'})



module.exports = {sequelize, User, Profile, Post, Comment};