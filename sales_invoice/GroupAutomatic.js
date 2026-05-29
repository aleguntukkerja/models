import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import DelayTime from "../DelayTime.js";
const { dataType } = Sequelize;

const GroupAutomatic  = db.define('group_automatic',{
    no_setting : {
        type : DataTypes.STRING
    },
    error_status : {
        type : DataTypes.TEXT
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
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    userId : {
        type : DataTypes.INTEGER
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    so_number : {
        type : DataTypes.BOOLEAN
    },
    do_number : {
        type : DataTypes.BOOLEAN
    },
    sq_number : {
        type : DataTypes.BOOLEAN
    },
    dp_number : {
        type : DataTypes.BOOLEAN
    },
    include_receipt : {
        type : DataTypes.BOOLEAN
    },
    auto_create_sr : {
        type : DataTypes.BOOLEAN
    },
    refresh_customer : {
        type : DataTypes.BOOLEAN
    },
    refresh_item : {
        type : DataTypes.BOOLEAN
    },
    typeAutoNumber : {
        type : DataTypes.STRING
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
});

GroupAutomatic.belongsTo(DelayTime);

export default GroupAutomatic;