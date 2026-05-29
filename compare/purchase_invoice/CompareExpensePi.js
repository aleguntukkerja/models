import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPi from "./CompareTransPi.js";

const CompareExpensePi = db.define('compare_expense_pi',{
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

CompareExpensePi.belongsTo(CompareTransPi,{ onDelete : 'cascade'});
CompareTransPi.hasMany(CompareExpensePi);
export default CompareExpensePi;
