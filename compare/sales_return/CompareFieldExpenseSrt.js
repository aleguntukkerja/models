import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpenseSrt from "./CompareExpenseSrt.js";

const CompareFieldExpenseSrt = db.define('compare_field_expense_srt',{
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

CompareFieldExpenseSrt.belongsTo(CompareExpenseSrt,{ onDelete : 'cascade'});
CompareExpenseSrt.hasMany(CompareFieldExpenseSrt)
export default CompareFieldExpenseSrt;
