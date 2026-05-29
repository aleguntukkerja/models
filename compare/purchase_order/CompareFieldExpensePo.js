import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareExpensePo from "./CompareExpensePo.js";

const CompareFieldExpensePo = db.define('compare_field_expense_po',{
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

CompareFieldExpensePo.belongsTo(CompareExpensePo,{ onDelete : 'cascade'});
CompareExpensePo.hasMany(CompareFieldExpensePo)
export default CompareFieldExpensePo;
