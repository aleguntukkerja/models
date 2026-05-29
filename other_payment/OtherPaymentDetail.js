import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import OtherPayment from "./OtherPayment.js";

const OtherPaymentDetail = db.define('other_payment_detail',{
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    amount : {
        type : DataTypes.STRING
    },
    expenseName : {
        type : DataTypes.STRING
    },
    _status : {
        type : DataTypes.STRING
    },
    dataClassification10Name : {
        type : DataTypes.STRING
    },
    dataClassification1Name : {
        type : DataTypes.STRING
    },
    dataClassification2Name : {
        type : DataTypes.STRING
    },
    dataClassification3Name : {
        type : DataTypes.STRING
    },
    dataClassification4Name : {
        type : DataTypes.STRING
    },
    dataClassification5Name : {
        type : DataTypes.STRING
    },
    dataClassification6Name : {
        type : DataTypes.STRING
    },
    dataClassification7Name : {
        type : DataTypes.STRING
    },
    dataClassification8Name : {
        type : DataTypes.STRING
    },
    dataClassification9Name : {
        type : DataTypes.STRING
    },
    departmentName : {
        type : DataTypes.STRING
    },
    projectNo : {
        type : DataTypes.STRING
    },
    projectName : {
        type : DataTypes.STRING
    },
    aolId : {
        type : DataTypes.INTEGER 
    },
    memo : {
        type : DataTypes.STRING 
    }
},{
    freezeTableName : true
})

OtherPaymentDetail.belongsTo(OtherPayment,{ onDelete : 'cascade'} )
export default OtherPaymentDetail;