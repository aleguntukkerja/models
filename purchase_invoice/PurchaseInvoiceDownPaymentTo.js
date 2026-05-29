import {DataTypes} from "sequelize";
import db from "../../config/Database.js";

const PurchaseInvoiceDownPaymentTo = db.define('purchase_invoice_downpayment_to', {
    invoiceNumber: {
        type: DataTypes.STRING
    },
    paymentAmount: {
        type: DataTypes.STRING
    },
    taxable: {
        type: DataTypes.BOOLEAN
    },
    description: {
        type: DataTypes.TEXT('long')
    }
}, {
    freezeTableName: true
});


export default PurchaseInvoiceDownPaymentTo;