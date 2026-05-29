import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import DB_Receipt from "./db_receipt.js";
import SalesReceiptDetailInvoice from "./SalesReceiptDetailInvoice";

const SalesReceipt = db.define('sales_receipt',{
    si_number : {
        type : DataTypes.STRING
    },
    number : {
        type : DataTypes.STRING
    },
    taxable : {
        type : DataTypes.BOOLEAN
    },
    error_status : {
        type : DataTypes.TEXT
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
    status : {
        type : DataTypes.INTEGER
    },
    salesInvoiceToId : {
        type : DataTypes.INTEGER
    },
    charField1 : {
        type : DataTypes.STRING
    },
    charField2 : {
        type : DataTypes.STRING
    },
    charField3 : {
        type : DataTypes.STRING
    },
    charField4 : {
        type : DataTypes.STRING
    },
    charField5 : {
        type : DataTypes.STRING
    },
    charField6 : {
        type : DataTypes.STRING
    },
    charField7 : {
        type : DataTypes.STRING
    },
    charField8 : {
        type : DataTypes.STRING
    },
    charField9 : {
        type : DataTypes.STRING
    },
    charField10 : {
        type : DataTypes.STRING
    },
    numericField1 : {
        type : DataTypes.STRING
    },
    numericField2 : {
        type : DataTypes.STRING
    },
    numericField3 : {
        type : DataTypes.STRING
    },
    numericField4 : {
        type : DataTypes.STRING
    },
    numericField5 : {
        type : DataTypes.STRING
    },
    numericField6 : {
        type : DataTypes.STRING
    },
    numericField7 : {
        type : DataTypes.STRING
    },
    numericField8 : {
        type : DataTypes.STRING
    },
    numericField9 : {
        type : DataTypes.STRING
    },
    numericField10 : {
        type : DataTypes.STRING
    },
    dateField1 : {
        type : DataTypes.STRING
    },
    dateField2 : {
        type : DataTypes.STRING
    },
    useCredit : {
        type : DataTypes.BOOLEAN
    },
    returnOverpay : {
        type : DataTypes.BOOLEAN
    },
    transDateFormat : {
        type : DataTypes.DATE
    }
},{
    freezeTableName : true
});

SalesReceipt.belongsTo(DB_Receipt);
SalesReceiptDetailInvoice.belongsTo(SalesReceipt,{ onDelete : 'cascade' });
DB_Receipt.hasMany(SalesReceipt,{ foreignKey : 'dbReceiptId'});
export default SalesReceipt;