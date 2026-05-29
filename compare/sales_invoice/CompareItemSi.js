import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSi from "./CompareTransSi.js";

const CompareItemSi = db.define('compare_item_si',{
    itemNameA : {
        type : DataTypes.STRING
    },
    itemNoA : {
        type : DataTypes.STRING
    },
    itemNameB : {
        type : DataTypes.STRING
    },
    itemNoB : {
        type : DataTypes.STRING
    },
    idA : {
        type : DataTypes.BIGINT
    },
    idB : {
        type : DataTypes.BIGINT
    },
    salesmanListNumberA : {
        type : DataTypes.TEXT
    },
    salesmanListNumberB : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.BOOLEAN
    },
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

CompareItemSi.belongsTo(CompareTransSi,{ onDelete : 'cascade'});
CompareTransSi.hasMany(CompareItemSi)
export default CompareItemSi;