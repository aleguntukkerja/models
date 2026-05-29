import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";
import PurchaseInvoiceSerialNumber from "./PurchaseInvoiceSerialNumber";

const {dataType} = Sequelize;

const PurchaseInvoiceItems = db.define('purchase_invoice_items', {
    itemCode: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    quantity: {
        type: DataTypes.STRING
    },
    unit: {
        type: DataTypes.STRING
    },
    unitPrice: {
        type: DataTypes.STRING
    },
    itemDiscountPercent: {
        type: DataTypes.STRING
    },
    itemDiscountFixed: {
        type: DataTypes.STRING
    },
    priceTotal: {
        type: DataTypes.STRING
    },
    warehouse: {
        type: DataTypes.STRING
    },
    department: {
        type: DataTypes.STRING
    },
    project: {
        type: DataTypes.STRING
    },
    requestNo: {
        type: DataTypes.STRING
    },
    orderNo: {
        type: DataTypes.STRING
    },
    receiveNo: {
        type: DataTypes.STRING
    },
    charField1: {
        type: DataTypes.TEXT('long')
    },
    charField2: {
        type: DataTypes.TEXT('long')
    },
    charField3: {
        type: DataTypes.TEXT('long')
    },
    charField4: {
        type: DataTypes.TEXT('long')
    },
    charField5: {
        type: DataTypes.TEXT('long')
    },
    charField6: {
        type: DataTypes.TEXT('long')
    },
    charField7: {
        type: DataTypes.TEXT('long')
    },
    charField8: {
        type: DataTypes.TEXT('long')
    },
    charField9: {
        type: DataTypes.TEXT('long')
    },
    charField10: {
        type: DataTypes.TEXT('long')
    },
    charField11: {
        type: DataTypes.TEXT('long')
    },
    charField12: {
        type: DataTypes.TEXT('long')
    },
    charField13: {
        type: DataTypes.TEXT('long')
    },
    charField14: {
        type: DataTypes.TEXT('long')
    },
    charField15: {
        type: DataTypes.TEXT('long')
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    error_line : {
        type: DataTypes.STRING,
        allowNull: true
    },
    numericField1: {
        type: DataTypes.TEXT('long')
    },
    numericField2: {
        type: DataTypes.TEXT('long')
    },
    numericField3: {
        type: DataTypes.TEXT('long')
    },
    numericField4: {
        type: DataTypes.TEXT('long')
    },
    numericField5: {
        type: DataTypes.TEXT('long')
    },
    numericField6: {
        type: DataTypes.TEXT('long')
    },
    numericField7: {
        type: DataTypes.TEXT('long')
    },
    numericField8: {
        type: DataTypes.TEXT('long')
    },
    numericField9: {
        type: DataTypes.TEXT('long')
    },
    numericField10: {
        type: DataTypes.TEXT('long')
    },
    dateField1: {
        type: DataTypes.STRING
    },
    dateField2: {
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
    useTax: {
        type: DataTypes.BOOLEAN
    },
    useTax2 : {
        type : DataTypes.BOOLEAN
    },
    useTax3 : {
        type : DataTypes.BOOLEAN
    },
}, {
    freezeTableName: true
});

PurchaseInvoiceSerialNumber.belongsTo(PurchaseInvoiceItems, {onDelete: 'cascade'});
PurchaseInvoiceItems.hasMany(PurchaseInvoiceSerialNumber)
export default PurchaseInvoiceItems;