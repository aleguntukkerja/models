import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import SalesReceipt from "./SalesReceipt.js";

const SalesReceiptTo = db.define('sales_receipt_to',{
    si_number : {
        type : DataTypes.STRING
    },
    number : {
        type : DataTypes.STRING
    },
    botName : {
        type : DataTypes.STRING
    },
    autoNumber : {
        type : DataTypes.STRING
    },
    autoNumberName : {
        type : DataTypes.STRING
    },
    branchName : {
        type : DataTypes.STRING
    },
    branchId : {
        type : DataTypes.INTEGER
    },
    customerName : {
        type : DataTypes.STRING
    },
    customerNo : {
        type : DataTypes.STRING
    },
    currencyCode : {
        type : DataTypes.STRING
    },
    chequeAmount : {
        type : DataTypes.BIGINT
    },
    chequeNo : {
        type : DataTypes.STRING
    },
    discountAccountName : {
        type : DataTypes.STRING
    },
    paymentManual : {
        type : DataTypes.BOOLEAN
    },
    chequeDate : {
        type : DataTypes.STRING
    }, 
    paymentValue : {
        type : DataTypes.BIGINT
    },
    departmentName : {
        type : DataTypes.STRING
    },
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    paymentMethod : {
        type : DataTypes.STRING
    },
    paymentMethodValue : {
        type : DataTypes.STRING
    },
    transDate : {
        type : DataTypes.STRING
    },
    rate : {
        type : DataTypes.STRING
    },
    fiscalRate : {
        type : DataTypes.STRING
    },
    discountAccount : {
        type : DataTypes.STRING
    },
    discountType : {
        type : DataTypes.STRING
    },
    discountValue : {
        type : DataTypes.INTEGER
    },
    description : {
        type : DataTypes.TEXT('long')
    },
    passValidateInvoiceDate : {
        type: DataTypes.BOOLEAN
    },
    statusPayment : {
        type : DataTypes.STRING
    },
    salesInvoiceToId : {
        type : DataTypes.INTEGER
    },
    useCredit : {
        type : DataTypes.BOOLEAN
    },
    returnOverpay : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SalesReceiptTo.belongsTo(SalesReceipt,{ onDelete : 'cascade'});
SalesReceipt.hasOne(SalesReceiptTo, { foreignKey : 'salesReceiptId'})
export default SalesReceiptTo;