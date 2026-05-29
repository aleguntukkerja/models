import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesInvoices from "./SalesInvoices.js";

const SalesInvoiceDownPayment = db.define('sales_invoice_downpayment',{
    invoiceNumber : {
        type : DataTypes.STRING
    },
    paymentAmount : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

SalesInvoiceDownPayment.belongsTo(SalesInvoices,{onDelete : 'CASCADE'});
SalesInvoices.hasMany(SalesInvoiceDownPayment);
export default SalesInvoiceDownPayment;