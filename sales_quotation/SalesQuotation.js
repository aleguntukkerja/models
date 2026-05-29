import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import SalesQuotationItem from "./SalesQuotationItem.js";
import SalesQuotationExpense from "./SalesQuotationExpense.js";

const SalesQuotation = db.define('sales_quotation', {
    error_status: {
        type: DataTypes.TEXT('long')
    },
    // aolId: {
    //     type: DataTypes.INTEGER
    // },
    branchId: {
        type: DataTypes.STRING
    },
    branchName: {
        type: DataTypes.STRING
    },
    number: {
        type: DataTypes.STRING
    },
    customerNo: {
        type: DataTypes.STRING
    },
    customerName: {
        type: DataTypes.STRING
    },
    cashDiscPercent: {
        type: DataTypes.STRING
    },
    cashDiscount: {
        type: DataTypes.STRING
    },
    fobName: {
        type: DataTypes.STRING
    },
    inclusiveTax: {
        type: DataTypes.BOOLEAN
    },
    manualClosed: {
        type: DataTypes.BOOLEAN
    },
    botName: {
        type: DataTypes.STRING
    },
    closeReason: {
        type: DataTypes.STRING
    },
    paymentTermName: {
        type: DataTypes.STRING
    },
    taxable: {
        type: DataTypes.STRING
    },
    toAddress: {
        type: DataTypes.STRING
    },
    shipmentName: {
        type: DataTypes.STRING
    },
    shipDate: {
        type: DataTypes.STRING
    },
    currencyCode: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.STRING
    },
    transDate: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    totalAmount: {
        type: DataTypes.STRING
    },
    charField1: {
        type: DataTypes.STRING
    },
    charField2: {
        type: DataTypes.STRING
    },
    charField3: {
        type: DataTypes.STRING
    },
    charField4: {
        type: DataTypes.STRING
    },
    charField5: {
        type: DataTypes.STRING
    },
    charField6: {
        type: DataTypes.STRING
    },
    charField7: {
        type: DataTypes.STRING
    },
    charField8: {
        type: DataTypes.STRING
    },
    charField9: {
        type: DataTypes.STRING
    },
    numericField1: {
        type: DataTypes.STRING
    },
    numericField2: {
        type: DataTypes.STRING
    },
    numericField3: {
        type: DataTypes.STRING
    },
    numericField4: {
        type: DataTypes.STRING
    },
    numericField5: {
        type: DataTypes.STRING
    },
    numericField6: {
        type: DataTypes.STRING
    },
    numericField7: {
        type: DataTypes.STRING
    },
    numericField8: {
        type: DataTypes.STRING
    },
    numericField9: {
        type: DataTypes.STRING
    },
    numericField10: {
        type: DataTypes.STRING
    },
    dateField1: {
        type: DataTypes.STRING
    },
    dateField2: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    // companyInformationId: {
    //     type: DataTypes.INTEGER
    // },
}, {
    freezeTableName: true
})

SalesQuotation.hasMany(SalesQuotationItem, { onDelete: 'cascade' });
SalesQuotationItem.belongsTo(SalesQuotation);

SalesQuotation.hasMany(SalesQuotationExpense, { onDelete: 'cascade' });
SalesQuotationExpense.belongsTo(SalesQuotation);

export default SalesQuotation;