import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import SalesReceiptDetailInvoiceTo from "./SalesReceiptDetailInvoiceTo.js";

const SalesReceiptDiscountsTo = db.define('sales_receipt_discounts_to',{
    aolId  : {
        type : DataTypes.INTEGER
    },
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    amount : {
        type : DataTypes.STRING
    },
    departmentName : {
        type : DataTypes.STRING
    },
    projectNo : {
        type : DataTypes.STRING
    },
    discountNotes : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

SalesReceiptDiscountsTo.belongsTo(SalesReceiptDetailInvoiceTo,{onDelete : 'cascade'});
export default SalesReceiptDiscountsTo;