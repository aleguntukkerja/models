import {DataTypes} from "sequelize";
import db from "../../config/Database.js";

const PurchaseInvoiceExpenseTo = db.define('purchase_invoice_expenses_to', {
    expenseAccountCode: {
        type: DataTypes.STRING
    },
    expenseAccountName: {
        type: DataTypes.STRING
    },
    expenseAmount: {
        type: DataTypes.INTEGER
    },
    allocateToItemCost: {
        type: DataTypes.BOOLEAN
    },
    chargedVendor: {
        type: DataTypes.STRING
    },
    department: {
        type: DataTypes.STRING
    },
    project: {
        type: DataTypes.STRING
    },
    orderNo: {
        type: DataTypes.STRING
    },
    dataClassification1: {
        type: DataTypes.TEXT('long')
    },
    dataClassification2: {
        type: DataTypes.TEXT('long')
    },
    dataClassification3: {
        type: DataTypes.TEXT('long')
    },
    dataClassification4: {
        type: DataTypes.TEXT('long')
    },
    dataClassification5: {
        type: DataTypes.TEXT('long')
    },
    dataClassification6: {
        type: DataTypes.TEXT('long')
    },
    dataClassification7: {
        type: DataTypes.TEXT('long')
    },
    dataClassification8: {
        type: DataTypes.TEXT('long')
    },
    dataClassification9: {
        type: DataTypes.TEXT('long')
    },
    dataClassification10: {
        type: DataTypes.TEXT('long')
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    expenseCurrencyCode : {
        type: DataTypes.STRING
    },
    amountCurrency : {
        type: DataTypes.STRING
    },
}, {
    freezeTableName: true
});

export default PurchaseInvoiceExpenseTo;