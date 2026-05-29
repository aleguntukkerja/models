import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpenseSi from "./CompareExpenseSi.js";

const CompareFieldExpenseSi = db.define('compare_field_expense_si',{
    valueA : {
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    },
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING 
    },
},{
    freezeTableName : true
});

CompareFieldExpenseSi.belongsTo(CompareExpenseSi,{ onDelete : 'cascade'});
CompareExpenseSi.hasMany(CompareFieldExpenseSi)
export default CompareFieldExpenseSi;