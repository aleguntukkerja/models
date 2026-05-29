import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpensePi from "./CompareExpensePi";

const CompareFieldExpensePi = db.define('compare_field_expense_pi',{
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

CompareFieldExpensePi.belongsTo(CompareExpensePi,{ onDelete : 'cascade'});
CompareExpensePi.hasMany(CompareFieldExpensePi);
export default CompareFieldExpensePi;
