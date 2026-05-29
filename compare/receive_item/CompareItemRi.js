import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransRi from "./CompareTransRi.js";

const CompareItemRi = db.define('compare_item_ri',{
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

CompareItemRi.belongsTo(CompareTransRi,{ onDelete : 'cascade'});
CompareTransRi.hasMany(CompareItemRi);
export default CompareItemRi;
