import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransJc from "./CompareTransJc.js";

const CompareExpenseJc = db.define('compare_expense_jc',{
    accountNameA : {
        type : DataTypes.STRING
    },
    accountNoA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    accountNameB : {
        type : DataTypes.STRING
    },
    accountNoB : {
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

CompareExpenseJc.belongsTo(CompareTransJc,{ onDelete : 'cascade'});
CompareTransJc.hasMany(CompareExpenseJc);
export default CompareExpenseJc;
