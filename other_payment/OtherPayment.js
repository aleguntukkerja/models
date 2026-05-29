import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import OtherPaymentOrder from "./OtherPaymentOrder.js";

const OtherPayment = db.define('other_payment',{
    error_line : {
        type : DataTypes.TEXT
    },
    aolId : {
        type : DataTypes.BIGINT
    },
    bankNo : {
        type : DataTypes.STRING
    },
    payee : {
        type : DataTypes.STRING
    },
    transDate : {
        type  : DataTypes.STRING
    },
    transDateFormat : {
        type : DataTypes.DATE
    },
    branchId : { 
        type : DataTypes.BIGINT
    },
    branchName : { 
        type : DataTypes.STRING
    },
    chequeDate : {
        type : DataTypes.STRING
    },
    chequeNo : {
        type : DataTypes.STRING
    },
    description : {
        type : DataTypes.STRING
    },
    number : {
        type : DataTypes.STRING
    },
    rate : {
        type : DataTypes.STRING
    },
    typeAutoNumber : {
        type : DataTypes.INTEGER
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.INTEGER
    },
    currency_code : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
})

OtherPayment.belongsTo(OtherPaymentOrder,{ onDelete : 'cascade'})
OtherPaymentOrder.hasMany(OtherPayment,{ foreignKey : 'otherPaymentOrderId'});
export default OtherPayment;