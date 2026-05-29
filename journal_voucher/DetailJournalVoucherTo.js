import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";

const DetailJournalVoucherTo = db.define('detail_journal_voucher_to',{
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    amount : {
        type : DataTypes.STRING
    },
    amountType : {
        type : DataTypes.STRING
    },
    baseAmount : {
        type : DataTypes.STRING
    },
    currency_code : {
        type : DataTypes.STRING
    },
    _status : {
        type : DataTypes.STRING
    },
    customerNo : {
        type : DataTypes.STRING
    },
    customerName : {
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
    employeeNo : {
        type : DataTypes.STRING
    },
    fixedAssetNo : {
        type : DataTypes.STRING
    },
    aol_id : {
        type : DataTypes.STRING
    },
    memo : {
        type : DataTypes.STRING
    },
    primeAmount : {
        type : DataTypes.STRING
    },
    projectNo : {
        type : DataTypes.STRING
    },
    projectName : {
        type : DataTypes.STRING
    },
    rate : {
        type : DataTypes.STRING
    },
    subsidiaryType : {
        type : DataTypes.STRING
    },
    vendorNo : {
        type : DataTypes.STRING
    },
    vendorName : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
})


export default DetailJournalVoucherTo;