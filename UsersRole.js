import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import Role from "./Role.js";

const UsersRole  = db.define('users_role',{
    user_id : {
        type :  DataTypes.INTEGER
    },
    role_id : {
        type :  DataTypes.INTEGER
    },
},{
    freezeTableName : true
});

// UsersRole.hasMany(Role)
export default UsersRole;