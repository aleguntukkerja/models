import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareDetailInvoice from "./CompareDetailInvoice.js"
const CompareFieldDetailInvoice = db.define('compare_field_detail_invoice',{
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

CompareFieldDetailInvoice.belongsTo(CompareDetailInvoice,{ onDelete : 'cascade'});
CompareDetailInvoice.hasMany(CompareFieldDetailInvoice);
export default CompareFieldDetailInvoice;