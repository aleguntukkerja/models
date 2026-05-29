import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesReceiptDiscounts from "./SalesReceiptDiscounts";

const SalesReceiptDetailInvoice  = db.define('sales_receipt_detail_invoice',{
    invoiceNumber : {
        type : DataTypes.STRING
    },
    invoiceDate : {
        type : DataTypes.STRING
    },
    owingForPayment : {
        type : DataTypes.STRING
    },
    paymentAmount : {
        type : DataTypes.STRING
    },
    discountAmount : {
        type : DataTypes.STRING
    },
    invoicePayment : {
        type : DataTypes.STRING
    },
    paidPph : {
        type : DataTypes.BOOLEAN
    },
    pphNumber : {
        type : DataTypes.STRING
    },
    departmentName : {
        type : DataTypes.STRING
    },
},{
    // freezeTableName : true
});

SalesReceiptDiscounts.belongsTo(SalesReceiptDetailInvoice,{ onDelete : 'cascade' });

export default SalesReceiptDetailInvoice;