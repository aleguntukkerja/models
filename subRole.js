import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import Permission from "./Permissions.js";

const { dataType } = Sequelize;

const subRole  = db.define('sub_role',{
    role_id : {
        type :  DataTypes.INTEGER 
    },
    role_menu : {
        type :  DataTypes.STRING
    },
    slug : {
        type :  DataTypes.STRING
    }
},{
    freezeTableName : true
});

subRole.hasMany(Permission,{ foreignKey : 'sub_role_id'});

export default subRole;