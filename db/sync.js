const {sequelize} = require("../model");
(async () => {
  await sequelize.sync({ force: true });
  console.log('All models are synced!');
  process.exit(0);
})();
