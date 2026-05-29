import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import GroupAutomatic from "./GroupAutomatic.js";
import Order_Group from "./OrderGroup.js";

const SiAutoMaticToSr = db.define('si_automatic_to_sr',{
    currencyCode : {
        type : DataTypes.STRING
    },
    autoNumber : {
        type : DataTypes.INTEGER
    },
    autoNumberName : {
        type : DataTypes.STRING
    },
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    discountAolId : {
        type : DataTypes.STRING
    },
    discountNumber : {
        type : DataTypes.STRING
    },
    discountName : {
        type : DataTypes.STRING
    },
    discountType : {
        type : DataTypes.STRING
    },
    discountValue : {
        type : DataTypes.INTEGER
    },
    paymentValue : {
        type : DataTypes.INTEGER
    },
    paymentMethod : {
        type : DataTypes.STRING
    },
    paymentMethodLabel : {
        type : DataTypes.STRING
    },
    rate : {
        type : DataTypes.STRING
    },
    fiscalRate : {
        type : DataTypes.STRING
    },
    paymentDate : {
        type : DataTypes.STRING
    },
    chequeNo : {
        type : DataTypes.STRING
    },
    chequeDate : {
        type : DataTypes.STRING
    },
    invoiceTax: {
        type: DataTypes.TEXT
    },
},{
    freezeTableName : true
});

SiAutoMaticToSr.belongsTo(GroupAutomatic,{ onDelete : 'cascade'});
SiAutoMaticToSr.belongsTo(Order_Group,{ onDelete : 'cascade'})
export default SiAutoMaticToSr;