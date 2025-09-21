const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("admin", "postgres", "Tanishka@123", {
  host: "localhost",
  dialect: "postgres", 
});

const connectDb = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connected:", sequelize.getDatabaseName());
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDb };