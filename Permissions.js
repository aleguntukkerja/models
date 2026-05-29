import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";

const { dataType } = Sequelize;

const Permission  = db.define('permissions',{
    sub_role_id : {
        type : DataTypes.INTEGER
    },
    permission_name : {
        type :  DataTypes.STRING
    },
    enable : {
        type :  DataTypes.BOOLEAN
    },
    // view : {
    //     type :  DataTypes.BOOLEAN
    // },
    create : {
        type :  DataTypes.BOOLEAN
    },
    update : {
        type :  DataTypes.BOOLEAN
    },
    delete : {
        type :  DataTypes.BOOLEAN
    },
    // suspend : {
    //     type :  DataTypes.BOOLEAN
    // },
    // users : {
    //     type :  DataTypes.BOOLEAN
    // },
},{
    freezeTableName : true
});


export default Permission;