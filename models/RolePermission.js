const DataTypes = require("sequelize")
const { sequelize } = require("../config/db")
const Role = require("./roles")
const Permission = require("./permission")

const RolePermission = sequelize.define(
    "RolePermission", {
        roleId : {
            type : DataTypes.INTEGER,
            allowNull : false,
            references : { model : Role, key : "id"}
        },

        permissionId : {
            type : DataTypes.INTEGER,
            allowNull : false,
            references : { model : Permission, key : "id"}
        }
    },{
        timestamps : false
    }
)

Role.belongsToMany(Permission, { through : RolePermission })
Permission.belongsToMany(Role, { through : RolePermission })

module.exports = RolePermission