import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import DelayTime from "../DelayTime.js";
const { dataType } = Sequelize;

const PurchaseInvoiceGroupAutomatic  = db.define('purchase_invoice_group_automatic',{
    no_setting : {
        type : DataTypes.STRING
    },
    order_type : {
        type : DataTypes.STRING
    },
    modul: {
        type : DataTypes.STRING
    },
    is_convert: {
        type : DataTypes.STRING
    },
    status: {
        type : DataTypes.INTEGER
    },
    startDate : {
        type : DataTypes.STRING
    },
    endDate : {
        type : DataTypes.STRING
    },
    db_from :{
        type : DataTypes.INTEGER
    },
    db_to :{
        type : DataTypes.INTEGER
    },
    branch : {
        type : DataTypes.TEXT('long')
    },
    vendor : {
        type : DataTypes.TEXT('long')
    },
    taxable : {
        type : DataTypes.BOOLEAN
    },
    no_taxable : {
        type : DataTypes.BOOLEAN
    },
    has_bot_from : {
        type : DataTypes.STRING
    },
    has_bot_to : {
        type : DataTypes.STRING
    },
    is_discount : {
        type : DataTypes.BOOLEAN
    },
    discount_type : {
        type : DataTypes.STRING
    },
    discount_value : {
        type : DataTypes.STRING
    },
    retrieval_date : {
        type : DataTypes.STRING
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    po_number : {
        type : DataTypes.BOOLEAN
    },
    ri_number : {
        type : DataTypes.BOOLEAN
    },
    ir_number : {
        type : DataTypes.BOOLEAN
    },
    dp_number : {
        type : DataTypes.BOOLEAN
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    userId : {
        type : DataTypes.INTEGER
    },
    refresh_vendor : {
        type : DataTypes.BOOLEAN
    },
    error_status: {
        type: DataTypes.TEXT('long')
    }
},{
    freezeTableName : true
});

PurchaseInvoiceGroupAutomatic.belongsTo(DelayTime);
export default PurchaseInvoiceGroupAutomatic;