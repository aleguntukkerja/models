import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import DelayTime from "../DelayTime.js";
const { dataType } = Sequelize;

const SalesReceiptGroupAutomatic  = db.define('sales_receipt_group_automatic',{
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
        type : DataTypes.STRING
    },
    customer : {
        type : DataTypes.TEXT('long')
    },
    has_bot_from : {
        type : DataTypes.STRING
    },
    has_bot_to : {
        type : DataTypes.STRING
    },
    retrieval_date : {
        type : DataTypes.STRING
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    userId : {
        type : DataTypes.INTEGER
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    autonumberId : {
        type : DataTypes.INTEGER
    },
    autonumberName : {
        type : DataTypes.STRING
    },
    error_status: {
        type: DataTypes.TEXT('long')
    },
    refresh_customer : {
        type : DataTypes.BOOLEAN
    },
    refresh_bank : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SalesReceiptGroupAutomatic.belongsTo(DelayTime, { onDelete : 'cascade'});
export default SalesReceiptGroupAutomatic;