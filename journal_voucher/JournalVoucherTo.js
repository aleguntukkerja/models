import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import DetailJournalVoucherTo from "./DetailJournalVoucherTo.js";
import JournalVoucher from "./JournalVoucher.js";

const JournalVoucherTo = db.define('journal_voucher_to',{
    typeAutoNumber : {
        type : DataTypes.STRING
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    aol_id : {
        type : DataTypes.INTEGER
    },
    number : {
        type : DataTypes.STRING
    },
    transNumber : {
        type : DataTypes.STRING
    },
    totalCredit : {
        type : DataTypes.STRING
    },
    totalDebit : {
        type : DataTypes.STRING
    },
    transactionType : {
        type : DataTypes.STRING
    },
    transactionTypeName : {
        type :  DataTypes.STRING
    },
    description : {
        type : DataTypes.TEXT
    },
    branchName : {
        type : DataTypes.STRING
    },
    branchId : {
        type : DataTypes.INTEGER
    },
    transDate : {
        type : DataTypes.STRING
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    is_status : {
        type : DataTypes.INTEGER
    },
    charField1 : {
        type : DataTypes.STRING
    },
    charField2 : {
        type : DataTypes.STRING
    },
    charField3 : {
        type : DataTypes.STRING
    },
    charField4 : {
        type : DataTypes.STRING
    },
    charField5 : {
        type : DataTypes.STRING
    },
    charField6 : {
        type : DataTypes.STRING
    },
    charField7 : {
        type : DataTypes.STRING
    },
    charField8 : {
        type : DataTypes.STRING
    },
    charField9 : {
        type : DataTypes.STRING
    },
    charField10 : {
        type : DataTypes.STRING
    },
    numericField1 : {
        type : DataTypes.STRING
    },
    numericField2 : {
        type : DataTypes.STRING
    },
    numericField3 : {
        type : DataTypes.STRING
    },
    numericField4 : {
        type : DataTypes.STRING
    },
    numericField5 : {
        type : DataTypes.STRING
    },
    numericField6 : {
        type : DataTypes.STRING
    },
    numericField7 : {
        type : DataTypes.STRING
    },
    numericField8 : {
        type : DataTypes.STRING
    },
    numericField9 : {
        type : DataTypes.STRING
    },
    numericField10 : {
        type : DataTypes.STRING
    },
    dateField1 : {
        type : DataTypes.STRING
    },
    dateField2 : {
        type : DataTypes.STRING
    },
    typeAutoNumber : {
        type : DataTypes.INTEGER
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

JournalVoucherTo.belongsTo(JournalVoucher,{ onDelete : 'cascade' })
DetailJournalVoucherTo.belongsTo(JournalVoucherTo,{ onDelete : 'cascade'});
JournalVoucher.hasOne(JournalVoucherTo,{ foreignKey : 'journalVoucherId'});
export default JournalVoucherTo;