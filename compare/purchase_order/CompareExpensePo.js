import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPo from "./CompareTransPo.js";

const CompareExpensePo = db.define('compare_expense_po',{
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

CompareExpensePo.belongsTo(CompareTransPo,{ onDelete : 'cascade'});
CompareTransPo.hasMany(CompareExpensePo);
export default CompareExpensePo;
