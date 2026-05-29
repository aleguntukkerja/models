import {  DataTypes } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const HistoryPayment = db.define('history_payment',{
    name : {
        type : DataTypes.STRING
    },
    pay_token : {
        type : DataTypes.STRING
    },
    payload : {
        type : DataTypes.TEXT('long')
    },
    payment_id : {
        type : DataTypes.STRING
    },
    transaction_id : {
        type : DataTypes.STRING
    },
    transaction_time : {
        type : DataTypes.STRING
    },
    bank : {
        type : DataTypes.STRING
    },
    va_number : {
        type : DataTypes.STRING
    },
    pdf_url : {
        type : DataTypes.STRING
    },
    payment_type : {
        type : DataTypes.STRING
    },
    total : {
        type : DataTypes.INTEGER
    },
    is_paid : {
        type : DataTypes.BOOLEAN
    },
    request_coin : {
        type : DataTypes.INTEGER
    },
    pdf_url : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.INTEGER
    },
    is_cancel : {
        type : DataTypes.BOOLEAN
    },
    userId : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

HistoryPayment.belongsTo(CompanyInformation);
export default HistoryPayment;