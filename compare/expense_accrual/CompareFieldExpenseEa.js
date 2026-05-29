import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpenseEa from "./CompareExpenseEa.js";

const CompareFieldExpenseEa = db.define('compare_field_expense_ea',{
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    valueA : {
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

CompareFieldExpenseEa.belongsTo(CompareExpenseEa,{ onDelete : 'cascade'});
CompareExpenseEa.hasMany(CompareFieldExpenseEa)
export default CompareFieldExpenseEa;
