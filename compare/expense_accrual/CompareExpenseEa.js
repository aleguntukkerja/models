import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransEa from "./CompareTransEa.js";

const CompareExpenseEa = db.define('compare_expense_ea',{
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

CompareExpenseEa.belongsTo(CompareTransEa,{ onDelete : 'cascade'});
CompareTransEa.hasMany(CompareExpenseEa);
export default CompareExpenseEa;
