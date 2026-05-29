import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpenseJc from "./CompareExpenseJc";

const CompareFieldExpenseJc = db.define('compare_field_expense_jc',{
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

CompareFieldExpenseJc.belongsTo(CompareExpenseJc,{ onDelete : 'cascade'});
CompareExpenseJc.hasMany(CompareFieldExpenseJc);
export default CompareFieldExpenseJc;
