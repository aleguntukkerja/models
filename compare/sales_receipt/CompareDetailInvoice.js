import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSr from "./CompareTransSr.js"

const CompareDetailInvoice = db.define('compare_detail_invoice',{
    invoiceNoA : {
        type : DataTypes.STRING
    },
    invoiceNoB : {
        type : DataTypes.STRING
    },
    paymentAmountA : {
        type : DataTypes.STRING
    },
    paymentAmountB : {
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
    }
},{
    freezeTableName : true
});

CompareDetailInvoice.belongsTo(CompareTransSr,{ onDelete : 'cascade'})
export default CompareDetailInvoice;