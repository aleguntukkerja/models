import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchasePayment from "./PurchasePayment.js";
import PurchasePaymentDiscount from "./PurchasePaymentDiscount";

const PurchasePaymentDetail = db.define('purchase_payment_detail', {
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

PurchasePaymentDetail.belongsTo(PurchasePayment,{ onDelete : 'cascade'})
PurchasePaymentDiscount.belongsTo(PurchasePaymentDetail,{onDelete:"CASCADE"});
export default PurchasePaymentDetail;