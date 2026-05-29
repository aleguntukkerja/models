import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransJc from "./CompareTransJc.js";

const CompareItemJc = db.define('compare_item_jc',{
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

CompareItemJc.belongsTo(CompareTransJc,{ onDelete : 'cascade'});
CompareTransJc.hasMany(CompareItemJc);
export default CompareItemJc;
