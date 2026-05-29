import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesInvoiceExpenses from "./SalesInvoiceExpense.js";
import SalesInvoiceItems from "./SalesInvoiceItems.js";
import SalesInvoicesTo from "./SalesInvoicesTo.js";

// status 0 = pending , 1 proccess , 3 success , 4 failed

const SalesInvoices  = db.define('sales_invoices',{
    no_setting : {//done
        type : DataTypes.STRING
    },
    aolId : {
        type : DataTypes.INTEGER
    },
    receiptId : {
        type : DataTypes.TEXT('long')
    },
    companyInformationId : {//done
        type : DataTypes.INTEGER
    },
    error_status : {
        type : DataTypes.TEXT('long')
    },
    customerNo : {//done
        type : DataTypes.STRING
    },
    customerName : {//done
        type : DataTypes.STRING
    },
    retailIdCard : {
        type : DataTypes.STRING
    },
    transDate : {//done
        type : DataTypes.STRING
    },
    taxable : {//done
        type : DataTypes.BOOLEAN
    },
    status : {//done
        type : DataTypes.INTEGER
    },
    number : {//done
        type : DataTypes.STRING
    }, 
    shipmentAddress : {//done
        type : DataTypes.STRING
    },
    inclusiveTax : {//done
        type : DataTypes.BOOLEAN
    },
    inclusiveTaxValue : {
        type : DataTypes.STRING
    },
    taxNumber : {//done
        type : DataTypes.STRING
    },
    description : {//done
        type : DataTypes.TEXT('long')
    },
    branchName : {//done
        type : DataTypes.STRING
    }, 
    cashDiscPercent : {//done
        type : DataTypes.STRING
    }, 
    cashDiscount : {//done
        type : DataTypes.STRING
    }, 
    shipmentName : {//done
        type : DataTypes.TEXT('long')
    }, 
    shipDate : {//done
        type : DataTypes.STRING
    },
    fob : {//done
        type : DataTypes.TEXT('long')
    },
    paymentTermName : {//done
        type : DataTypes.TEXT('long')
    }, 
    poNumber : {//done
        type : DataTypes.STRING
    },
    charField1 : {//done
        type : DataTypes.STRING
    },
    charField2 : {//done
        type : DataTypes.STRING
    },
    charField3 : {//done
        type : DataTypes.STRING
    },
    charField4 : {//done
        type : DataTypes.STRING
    },
    charField5 : {//done
        type : DataTypes.STRING
    },
    charField6 : {//done
        type : DataTypes.STRING
    },
    charField7 : {//done
        type : DataTypes.STRING
    },
    charField8 : {//done
        type : DataTypes.STRING
    },
    charField9 : {//done
        type : DataTypes.STRING
    },
    charField10 : {//done
        type : DataTypes.STRING
    },
    numericField1 : {//done
        type : DataTypes.STRING
    },
    numericField2 : {//done
        type : DataTypes.STRING
    },
    numericField3 : {//done
        type : DataTypes.STRING
    },
    numericField4 : {//done
        type : DataTypes.STRING
    },
    numericField5 : {//done
        type : DataTypes.STRING
    },
    numericField6 : {//done
        type : DataTypes.STRING
    },
    numericField7 : {//done
        type : DataTypes.STRING
    },
    numericField8 : {//done
        type : DataTypes.STRING
    },
    numericField9 : {//done
        type : DataTypes.STRING
    },
    numericField10 : {//done
        type : DataTypes.STRING
    },
    dateField1 : {//done
        type : DataTypes.STRING
    },
    dateField2 : {//done
        type : DataTypes.STRING
    },
    currencyCode : {//done
        type : DataTypes.STRING
    },
    symbol : {//done
        type : DataTypes.STRING
    },
    rate : {//done
        type : DataTypes.STRING
    },
    fiscalRate : {//done
        type : DataTypes.STRING
    },
    documentCode :{//done
        type : DataTypes.STRING
    },
    tax1Name : {//done
        type : DataTypes.STRING
    }, 
    taxDate:{//done
        type : DataTypes.STRING
    },
    dppAmount:{//done
        type : DataTypes.STRING
    },
    totalAmount : {
        type : DataTypes.INTEGER
    },
    transDateFormat : {
        type : DataTypes.DATE
    },
    reverseInvoice : {
        type : DataTypes.BOOLEAN
    },
    orderDownPaymentNumber : {
        type : DataTypes.STRING
    },
    retailWpName : {
        type: DataTypes.STRING
    },
    documentTransaction : {
        type: DataTypes.STRING
    },
    invoiceDp : {
        type: DataTypes.BOOLEAN
    },
    inputDownPayment: {
        type: DataTypes.STRING
    },
    notesIdTax : {
        type: DataTypes.STRING
    },
    taxType : {
        type: DataTypes.STRING
    }
},{
    // freezeTableName : true
});

SalesInvoices.hasOne(SalesInvoicesTo);
SalesInvoiceItems.belongsTo(SalesInvoices);
SalesInvoiceExpenses.belongsTo(SalesInvoices);
export default SalesInvoices;