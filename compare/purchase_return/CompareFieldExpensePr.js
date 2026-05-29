import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpensePr from "./CompareExpensePr.js";

const CompareFieldExpensePr = db.define('compare_field_expense_pr',{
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

CompareFieldExpensePr.belongsTo(CompareExpensePr,{ onDelete : 'cascade'});
CompareExpensePr.hasMany(CompareFieldExpensePr)
export default CompareFieldExpensePr;
