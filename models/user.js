    const { DataTypes } = require("sequelize");
    const { sequelize } = require("../config/db"); // Make sure this path is correct
    const Role = require("./roles");
    const bcrypt = require("bcryptjs");

    const User = sequelize.define("User", {
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { isEmail: true }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    }, { timestamps: true });

    // Sequelize Hook to hash password before user is created
    User.beforeCreate(async (user) => {
        user.password = await bcrypt.hash(user.password, 12);
    });

    // Associations
    User.belongsTo(Role, { foreignKey: "roleId" });
    Role.hasMany(User, { foreignKey: "roleId" });

    module.exports = User;