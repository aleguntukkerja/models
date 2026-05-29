import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import PurchaseInvoices from "./PurchaseInvoices";
import PurchaseInvoiceGroupAutomatic from "./PurchaseInvoiceGroupAutomatic";
import DelayTime from "../DelayTime.js";

/**
 * NOTE: Statuses Info
 * 0 = pending,
 * 1 = pending,
 * 2 = on progress,
 * 3 = failed,
 * 4 = partial failed,
 * 5 = successfully
 */

const PurchaseInvoiceGroup = db.define('purchase_invoice_group', {
    no_setting: {
        type: DataTypes.STRING
    },
    order_type: {
        type: DataTypes.STRING
    },
    modul: {
        type: DataTypes.STRING
    },
    is_convert: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    startDate: {
        type: DataTypes.STRING
    },
    endDate: {
        type: DataTypes.STRING
    },
    db_from: {
        type: DataTypes.INTEGER
    },
    db_to: {
        type: DataTypes.INTEGER
    },
    branch: {
        type: DataTypes.TEXT('long')
    },
    vendor: {
        type: DataTypes.TEXT('long')
    },
    taxable: {
        type: DataTypes.BOOLEAN
    },
    no_taxable: {
        type: DataTypes.BOOLEAN
    },
    has_bot_id: {
        type: DataTypes.STRING
    },
    is_discount: {
        type: DataTypes.BOOLEAN
    },
    discount_type: {
        type: DataTypes.STRING
    },
    discount_value: {
        type: DataTypes.STRING
    },
    has_bot_from : {
        type : DataTypes.STRING
    },
    has_bot_to : {
        type : DataTypes.STRING
    },
    retrieval_date: {
        type: DataTypes.STRING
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
    progress: {
        type: DataTypes.STRING
    },
    error_status: {
        type: DataTypes.TEXT('long')
    },
    success_count : {
        type : DataTypes.INTEGER
    },
    failed_count : {
        type : DataTypes.INTEGER
    },
    progress_count : {
        type : DataTypes.INTEGER
    },
    userId : {
        type : DataTypes.INTEGER
    },
    refresh_vendor : {
        type : DataTypes.BOOLEAN
    },
    refresh_item : {
        type : DataTypes.BOOLEAN
    },
    error_item : {
        type : DataTypes.TEXT('long')
    }
}, {
    freezeTableName: true
});

PurchaseInvoiceGroup.belongsTo(CompanyInformation);
PurchaseInvoices.belongsTo(PurchaseInvoiceGroup);
PurchaseInvoiceGroup.belongsTo(PurchaseInvoiceGroup,{ onDelete : 'cascade'});
PurchaseInvoiceGroup.belongsTo(PurchaseInvoiceGroupAutomatic);
PurchaseInvoiceGroup.belongsTo(DelayTime);
PurchaseInvoiceGroup.hasMany(PurchaseInvoices,{ foreignKey : 'purchaseInvoiceGroupId'});
export default PurchaseInvoiceGroup;