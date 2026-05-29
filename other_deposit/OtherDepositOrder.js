import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js"
// status 0 pending , 1 pending , 2 on progress , 3 failed , 4 fartial failed , 5 successfully

const OtherDepositOrder  = db.define('other_deposit_order',{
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
        type : DataTypes.TEXT
    },
    typeAutoNumber : {
        type : DataTypes.INTEGER
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    discount_type : {
        type : DataTypes.STRING
    },
    refresh_bank : {
        type : DataTypes.BOOLEAN
    },
    error_bank : {
        type : DataTypes.TEXT
    },
    userId : {
        type : DataTypes.INTEGER
    },
},{
    freezeTableName : true
});
 
OtherDepositOrder.belongsTo(DelayTime);
OtherDepositOrder.belongsTo(CompanyInformation);
OtherDepositOrder.hasMany(OtherDepositOrder,{ onDelete : 'cascade' });

export default OtherDepositOrder;