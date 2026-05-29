import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";

// status 0 pending , 1 pending , 2 on progress , 3 failed , 4 fartial failed , 5 successfully
const PurchasePaymentGroup  = db.define('purchase_payment_group',{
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
    has_bot_from : {
        type : DataTypes.STRING
    },
    has_bot_to : {
        type : DataTypes.STRING
    },
    is_discount : {
        type : DataTypes.BOOLEAN
    },
    retrieval_date : {
        type : DataTypes.STRING
    },
    progress : {
        type : DataTypes.STRING
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    error_status : {
        type : DataTypes.STRING
    },
    userId : {
        type : DataTypes.INTEGER
    },
    typeAutoNumber : {
        type : DataTypes.BIGINT
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    delayTimeId : {
        type : DataTypes.INTEGER
    },
    refresh_bank : {
        type : DataTypes.BOOLEAN
    },
},{
    freezeTableName : true
});

PurchasePaymentGroup.belongsTo(DelayTime);
PurchasePaymentGroup.belongsTo(CompanyInformation);
PurchasePaymentGroup.hasMany(PurchasePaymentGroup,{ onDelete : 'cascade' });
// SalesDownPaymentGroup.hasMany(SalesDownPayment)
export default PurchasePaymentGroup;