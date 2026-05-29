import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareDetailInvoicesPp from "./CompareDetailInvoicesPp.js";

const CompareFieldDetailInvoicesPp = db.define('compare_field_detail_invoices_pp',{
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

CompareFieldDetailInvoicesPp.belongsTo(CompareDetailInvoicesPp,{ onDelete : 'cascade'});
CompareDetailInvoicesPp.hasMany(CompareFieldDetailInvoicesPp)
export default CompareFieldDetailInvoicesPp;
