import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSi from "./CompareTransSi.js";

const CompareExpenseSi = db.define('compare_expense_si',{
    accountNoA : {
        type : DataTypes.STRING
    },
    expenseNameA : {
        type : DataTypes.STRING
    },
    accountNoB : {
        type : DataTypes.STRING
    },
    expenseNameB : {
        type : DataTypes.STRING
    },
    idA : {
        type : DataTypes.BIGINT
    },
    idB : {
        type : DataTypes.BIGINT
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    markAs : {
        type : DataTypes.BOOLEAN 
    },
    isMismatch : {
        type : DataTypes.BOOLEAN
    },
    status : {
        type : DataTypes.INTEGER
    } 
},{
    freezeTableName : true
});

CompareExpenseSi.belongsTo(CompareTransSi,{ onDelete : 'cascade'});
CompareTransSi.hasMany(CompareExpenseSi)
export default CompareExpenseSi;