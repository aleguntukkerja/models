import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchasePaymentDiscountTo from "./PurchasePaymentDiscountTo";
import PurchasePaymentTo from "./PurchasePaymentTo";

const PurchasePaymentDetailTo = db.define('purchase_payment_detail_to', {
    piInvoiceNo: {
        type: DataTypes.STRING
    },
    vendorInvoiceNo: {
        type: DataTypes.STRING
    },
    invoiceDate: {
        type: DataTypes.STRING
    },
    owingForPayment: {
        type: DataTypes.STRING
    },
    paymentAmount: {
        type: DataTypes.STRING
    },
    paidPph: {
        type: DataTypes.BOOLEAN
    },
    pphNumber: {
        type: DataTypes.STRING
    },
    pphAmount: {
        type: DataTypes.STRING
    }
}, {
    freezeTableName: true
});

PurchasePaymentDetailTo.belongsTo(PurchasePaymentTo,{ onDelete : 'cascade'} )
PurchasePaymentDiscountTo.belongsTo(PurchasePaymentDetailTo,{onDelete :"CASCADE"});
export default PurchasePaymentDetailTo;