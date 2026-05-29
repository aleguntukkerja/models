import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSi from "./CompareTransSi.js";

const CompareDownPaymentSi = db.define('compare_down_payment_si',{
    invoiceNumberA : {
        type : DataTypes.STRING
    },
    paymentAmountA : {
        type : DataTypes.STRING
    },
    invoiceNumberB : { 
        type : DataTypes.STRING
    },
    paymentAmountB : {
        type : DataTypes.STRING
    },
    idA : {
        type : DataTypes.BIGINT
    },
    idB : {
        type : DataTypes.BIGINT
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.BOOLEAN
    },
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

CompareDownPaymentSi.belongsTo(CompareTransSi,{ onDelete : 'cascade'});
CompareTransSi.hasMany(CompareDownPaymentSi)
export default CompareDownPaymentSi;