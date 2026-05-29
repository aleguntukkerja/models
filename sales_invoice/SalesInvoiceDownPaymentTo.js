import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";

const SalesInvoiceDownPaymentTo = db.define('sales_invoice_downpayment_to',{
    invoiceNumber : {
        type : DataTypes.STRING
    },
    paymentAmount : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true 
});


export default SalesInvoiceDownPaymentTo;