import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";

const RoleBot  = db.define('role_bot',{
    bot_id : {
        type :  DataTypes.INTEGER
    },
    role_id : {
        type :  DataTypes.INTEGER
    },
},{
    freezeTableName : true
});


export default RoleBot;