import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPr from "./CompareTransPr.js";

const CompareItemPr = db.define('compare_item_pr',{
    itemNameA : {
        type : DataTypes.STRING
    },
    itemNoA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    itemNameB : {
        type : DataTypes.STRING
    },
    itemNoB : {
        type : DataTypes.STRING
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    aolIdA : {
        type : DataTypes.INTEGER
    },
    aolIdB : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

CompareItemPr.belongsTo(CompareTransPr,{ onDelete : 'cascade'});
CompareTransPr.hasMany(CompareItemPr);
export default CompareItemPr;
