import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchasePaymentGroup from "./PurchasePaymentGroup";

const PurchasePayment = db.define('purchase_payment', {
    error_line: {
        type: DataTypes.TEXT
    },
    vendorNo: {
        type: DataTypes.STRING
    },
    vendorName: {
        type: DataTypes.STRING
    },
    bankNo: {
        type: DataTypes.STRING
    },
    bankName: {
        type: DataTypes.STRING
    },
    currencyCode: {
        type: DataTypes.STRING
    },
    voucherNo: {
        type: DataTypes.STRING
    },
    paymentAmount: {
        type: DataTypes.STRING
    },
    transactionDate: {
        type: DataTypes.STRING
    },
    paymentMethodCode: {
        type: DataTypes.STRING
    },
    paymentMethodValue: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    voidCheq: {
        type: DataTypes.BOOLEAN
    },
    branchNo: {
        type: DataTypes.STRING
    },
    branchName: {
        type: DataTypes.STRING
    },
    reconciled: {
        type: DataTypes.BOOLEAN
    },
    equivalentAmount: {
        type: DataTypes.STRING
    },
    discount: {
        type: DataTypes.STRING
    },
    overpay: {
        type: DataTypes.STRING
    },
    invoicePaid: {
        type: DataTypes.STRING
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    typeAutonumberName: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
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
    charField10: {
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
    rate: {
        type: DataTypes.STRING
    },
    botName: {
        type: DataTypes.STRING
    },
    transDateFormat: { 
        type: DataTypes.DATE
    }
}, {
    freezeTableName: true
});


PurchasePayment.belongsTo(PurchasePaymentGroup,{ onDelete : 'cascade'})
PurchasePaymentGroup.hasMany(PurchasePayment,{ foreignKey : 'purchasePaymentGroupId'});
export default PurchasePayment;