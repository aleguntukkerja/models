import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import OtherDeposit from "./OtherDeposit.js";

const OtherDepositTo = db.define('other_deposit_to',{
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
        type : DataTypes.INTEGER
    },
    typeAutoNumber : { 
        type : DataTypes.INTEGER
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    bot_name : {
        type : DataTypes.STRING
    },
    currency_code : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
})

OtherDepositTo.belongsTo(OtherDeposit,{ onDelete : 'cascade'});
OtherDeposit.hasOne(OtherDepositTo,{ foreignKey : 'otherDepositId'});
export default OtherDepositTo;