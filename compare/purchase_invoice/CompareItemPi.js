import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPi from "./CompareTransPi.js";

const CompareItemPi = db.define('compare_item_pi',{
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

CompareItemPi.belongsTo(CompareTransPi,{ onDelete : 'cascade'});
CompareTransPi.hasMany(CompareItemPi);
export default CompareItemPi;
