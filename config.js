const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("", "root", "MyHock3yGod33!Sql", {
  host: "localhost",
  dialect: "mysql",
});

// export the sequelize connection object
module.exports = sequelize;
