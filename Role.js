import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import RoleBot from "./RoleBot.js";
import subRole from "./subRole.js";
import UsersRole from "./UsersRole.js";

const { dataType } = Sequelize;

const Role  = db.define('role',{
    user_id : {
        type :  DataTypes.INTEGER 
    },
    role_name : {
        type :  DataTypes.STRING
    },
    slug : {
        type :  DataTypes.STRING
    },
    description : {
        type :  DataTypes.STRING
    },
},{
    freezeTableName : true
});

Role.hasMany(UsersRole,{ foreignKey : 'role_id'});
Role.hasMany(subRole,{ foreignKey : 'role_id'});
Role.hasMany(RoleBot,{ foreignKey : 'role_id'});
// UsersRole.hasMany(Role,{foreignKey : 'id'});

export default Role; 