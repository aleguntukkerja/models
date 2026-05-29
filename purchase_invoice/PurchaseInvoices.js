import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import PurchaseInvoiceExpense from "./PurchaseInvoiceExpense";
import PurchaseInvoiceDownPayment from "./PurchaseInvoiceDownPayment";
import PurchaseInvoiceItems from "./PurchaseInvoiceItems";
import PurchaseInvoicesTo from "./PurchaseInvoicesTo";

/**
 * NOTE: Statuses Info
 * 0 = pending,
 * 1 = pending,
 * 2 = proccess,
 * 3 = success,
 * 4 = failed,
 */

const PurchaseInvoices = db.define('purchase_invoices', {
    // BAMBOO INFO
    noSetting: {
        type: DataTypes.STRING
    },
    companyId: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.TEXT('long')
    },
    isStatus: {
        type: DataTypes.INTEGER
    },

    // HEADER INFO
    vendorCode: {
        type: DataTypes.STRING
    },
    vendorName: {
        type: DataTypes.STRING
    },
    transactionDate: {
        type: DataTypes.STRING
    },
    formNumber: {
        type: DataTypes.STRING
    },
    currencyCode: {
        type: DataTypes.STRING
    },
    symbol: {
        type: DataTypes.STRING
    },
    kursRtl: {
        type: DataTypes.STRING
    },
    kursPjk: {
        type: DataTypes.STRING
    },
    noFaktur: {
        type: DataTypes.STRING
    },
    vendorBankAccount: {
        type: DataTypes.STRING
    },
    paymentTerm: {
        type: DataTypes.TEXT('long')
    },
    address: {
        type: DataTypes.TEXT('long')
    },
    branch: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    taxStatus: {
        type: DataTypes.BOOLEAN
    },
    inclusiveTax: {
        type: DataTypes.BOOLEAN
    },
    inclusiveTaxValue: {
        type: DataTypes.STRING
    },
    taxDate: {
        type: DataTypes.STRING
    },
    taxNumber: { 
        type: DataTypes.STRING
    },
    discountPercent: {
        type: DataTypes.STRING
    },
    discountFixed: {
        type: DataTypes.STRING
    },
    shipmentDate: {
        type: DataTypes.STRING
    },
    shipment: {
        type: DataTypes.TEXT('long')
    },
    dppAmount: {
        type: DataTypes.STRING
    },
    totalDownPayment: {
        type: DataTypes.STRING
    },
    totalAmount: {
        type: DataTypes.STRING
    },
    documentCode: {
        type: DataTypes.STRING
    },
    transactionCode: {
        type: DataTypes.STRING
    },
    // OTHERS INFO
    fob: {
        type: DataTypes.TEXT('long')
    },
    customChar1: {
        type: DataTypes.TEXT('long')
    },
    customChar2: {
        type: DataTypes.TEXT('long')
    },
    customChar3: {
        type: DataTypes.TEXT('long')
    },
    customChar4: {
        type: DataTypes.TEXT('long')
    },
    customChar5: {
        type: DataTypes.TEXT('long')
    },
    customChar6: {
        type: DataTypes.TEXT('long')
    },
    customChar7: {
        type: DataTypes.TEXT('long')
    },
    customChar8: {
        type: DataTypes.TEXT('long')
    },
    customChar9: {
        type: DataTypes.TEXT('long')
    },
    customChar10: {
        type: DataTypes.TEXT('long')
    },
    customNum1: {
        type: DataTypes.TEXT('long')
    },
    customNum2: {
        type: DataTypes.TEXT('long')
    },
    customNum3: {
        type: DataTypes.TEXT('long')
    },
    customNum4: {
        type: DataTypes.TEXT('long')
    },
    customNum5: {
        type: DataTypes.TEXT('long')
    },
    customNum6: {
        type: DataTypes.TEXT('long')
    },
    customNum7: {
        type: DataTypes.TEXT('long')
    },
    customNum8: {
        type: DataTypes.TEXT('long')
    },
    customNum9: {
        type: DataTypes.TEXT('long')
    },
    customNum10: {
        type: DataTypes.TEXT('long')
    },
    customDate1: {
        type: DataTypes.STRING
    },
    customDate2: {
        type: DataTypes.STRING
    },
    transDateFormat: { 
        type: DataTypes.DATE
    },
    invoiceDp : {
        type: DataTypes.BOOLEAN
    },
    orderDownPaymentNumber : {
        type: DataTypes.STRING
    },
    reverseInvoice : {
        type: DataTypes.BOOLEAN
    },
    documentTransaction : {
        type: DataTypes.STRING
    },
    notesIdTax : {
        type: DataTypes.STRING
    },
    taxType : {
        type: DataTypes.STRING
    }
    
});

PurchaseInvoices.hasOne(PurchaseInvoicesTo);
PurchaseInvoiceItems.belongsTo(PurchaseInvoices);
PurchaseInvoices.hasMany(PurchaseInvoiceItems);
PurchaseInvoiceExpense.belongsTo(PurchaseInvoices);
PurchaseInvoices.hasMany(PurchaseInvoiceExpense)
PurchaseInvoiceDownPayment.belongsTo(PurchaseInvoices);
PurchaseInvoices.hasMany(PurchaseInvoiceDownPayment);
export default PurchaseInvoices;