const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sequelizemode', 'root', 'root', {
    host: 'localhost',
    port: 8889,
    dialect: 'mysql'
});


// sequelize.authenticate().then(() => {
//     console.log("DB Connected Successfully");
// }).catch((err) => {
//     console.log(`Error: ${err}`);
// })

module.exports = sequelize