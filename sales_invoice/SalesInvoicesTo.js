import { DataTypes, Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesInvoiceDownPaymentTo from "./SalesInvoiceDownPaymentTo.js";
import SalesInvoiceExpensesTo from "./SalesInvoiceExpenseTo.js";
import SalesInvoiceItemsTo from "./SalesInvoiceItemsTo.js";
const { dataType } = Sequelize;

const SalesInvoicesTo = db.define('sales_invoices_to', {
    no_setting: {//done
        type: DataTypes.STRING
    },
    companyInformationId: {//done
        type: DataTypes.INTEGER
    },
    aolId: {//done
        type: DataTypes.INTEGER
    },
    taxOwing: {
        type: DataTypes.STRING
    },
    primeOwing: {
        type: DataTypes.STRING
    },
    botId: {
        type: DataTypes.INTEGER
    },
    botName: {
        type: DataTypes.STRING
    },
    customerNo: {//done
        type: DataTypes.STRING
    },
    customerName: {//done
        type: DataTypes.STRING
    },
    retailIdCard: {//done
        type: DataTypes.STRING
    },
    transDate: {//done
        type: DataTypes.STRING
    },
    taxable: {//done
        type: DataTypes.BOOLEAN
    },
    number: {//done
        type: DataTypes.STRING
    },
    shipmentAddress: {//done
        type: DataTypes.STRING
    },
    inclusiveTax: {//done
        type: DataTypes.BOOLEAN
    },
    inclusiveTaxValue: {
        type: DataTypes.STRING
    },
    taxNumber: {//done
        type: DataTypes.STRING
    },
    description: {//done
        type: DataTypes.TEXT('long')
    },
    branchName: {//done
        type: DataTypes.STRING
    },
    cashDiscPercent: {//done
        type: DataTypes.STRING
    },
    cashDiscount: {//done
        type: DataTypes.STRING
    },
    shipmentName: {//done
        type: DataTypes.TEXT('long')
    },
    shipDate: {//done
        type: DataTypes.STRING
    },
    fob: {//done
        type: DataTypes.TEXT('long')
    },
    paymentTermName: {//done
        type: DataTypes.TEXT('long')
    },
    poNumber: {//done
        type: DataTypes.STRING
    },
    charField1: {//done
        type: DataTypes.STRING
    },
    charField2: {//done
        type: DataTypes.STRING
    },
    charField3: {//done
        type: DataTypes.STRING
    },
    charField4: {//done
        type: DataTypes.STRING
    },
    charField5: {//done
        type: DataTypes.STRING
    },
    charField6: {//done
        type: DataTypes.STRING
    },
    charField7: {//done
        type: DataTypes.STRING
    },
    charField8: {//done
        type: DataTypes.STRING
    },
    charField9: {//done
        type: DataTypes.STRING
    },
    charField10: {//done
        type: DataTypes.STRING
    },
    numericField1: {//done
        type: DataTypes.STRING
    },
    numericField2: {//done
        type: DataTypes.STRING
    },
    numericField3: {//done
        type: DataTypes.STRING
    },
    numericField4: {//done
        type: DataTypes.STRING
    },
    numericField5: {//done
        type: DataTypes.STRING
    },
    numericField6: {//done
        type: DataTypes.STRING
    },
    numericField7: {//done
        type: DataTypes.STRING
    },
    numericField8: {//done
        type: DataTypes.STRING
    },
    numericField9: {//done
        type: DataTypes.STRING
    },
    numericField10: {//done
        type: DataTypes.STRING
    },
    dateField1: {//done
        type: DataTypes.STRING
    },
    dateField2: {//done
        type: DataTypes.STRING
    },
    currencyCode: {//done
        type: DataTypes.STRING
    },
    rate: {//done
        type: DataTypes.STRING
    },
    fiscalRate: {//done
        type: DataTypes.STRING
    },
    documentCode: {//done
        type: DataTypes.STRING
    },
    tax1Name: {//done
        type: DataTypes.STRING
    },
    taxDate: {//done
        type: DataTypes.STRING
    },
    dppAmount: {//done
        type: DataTypes.STRING
    },
    discount: {//done
        type: DataTypes.STRING
    },
    discountType: {
        type: DataTypes.STRING
    },
    totalAmount: {
        type: DataTypes.INTEGER
    },
    reverseInvoice: {
        type: DataTypes.BOOLEAN
    },
    orderDownPaymentNumber: {
        type: DataTypes.STRING
    },
    retailWpName: {
        type: DataTypes.STRING
    },
    documentTransaction: {
        type: DataTypes.STRING
    },
    invoiceDp: {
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
}, {
    freezeTableName: true
});

SalesInvoiceItemsTo.belongsTo(SalesInvoicesTo);
SalesInvoiceExpensesTo.belongsTo(SalesInvoicesTo);
SalesInvoiceDownPaymentTo.belongsTo(SalesInvoicesTo);

export default SalesInvoicesTo;