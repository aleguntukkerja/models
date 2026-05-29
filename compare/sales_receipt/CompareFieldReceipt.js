import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSr from "./CompareTransSr.js";

const CompareFieldReceipt = db.define('compare_field_receipt',{
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    checkedB :{
        type : DataTypes.BOOLEAN
    },
    valueA : {
        type : DataTypes.TEXT
    },
    valueB : {
        type : DataTypes.TEXT
    },
    field : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.INTEGER
    },
    name : {
        type : DataTypes.STRING
    },
    isMismatch : {
        type : DataTypes.BOOLEAN
    },
    markAs : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

CompareFieldReceipt.belongsTo(CompareTransSr,{ onDelete : 'cascade'});
CompareTransSr.hasMany(CompareFieldReceipt);
export default CompareFieldReceipt;