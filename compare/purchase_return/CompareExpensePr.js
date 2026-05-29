import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPr from "./CompareTransPr.js";

const CompareExpensePr = db.define('compare_expense_pr',{
    expenseNameA : {
        type : DataTypes.STRING
    },
    expenseNoA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    expenseNameB : {
        type : DataTypes.STRING
    },
    expenseNoB : {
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

CompareExpensePr.belongsTo(CompareTransPr,{ onDelete : 'cascade'});
CompareTransPr.hasMany(CompareExpensePr);
export default CompareExpensePr;
