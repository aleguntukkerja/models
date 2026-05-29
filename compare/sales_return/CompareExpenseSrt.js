import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSrt from "./CompareTransSrt.js";

const CompareExpenseSrt = db.define('compare_expense_srt',{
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
// test

CompareExpenseSrt.belongsTo(CompareTransSrt,{ onDelete : 'cascade'});
CompareTransSrt.hasMany(CompareExpenseSrt);
export default CompareExpenseSrt;
