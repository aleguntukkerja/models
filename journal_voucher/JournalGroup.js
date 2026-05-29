import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import JournalVoucher from "./JournalVoucher.js";
import DelayTime from "../DelayTime.js";
const { dataType } = Sequelize;
// status 0 pending , 1 pending , 2 on progress , 3 failed , 4 fartial failed , 5 successfully

const JournalGroup  = db.define('journal_group',{
    no_setting : {
        type : DataTypes.STRING
    },
    order_type : {
        type : DataTypes.STRING
    },
    user_id : {
        type :  DataTypes.INTEGER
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
    discount_type : {
        type : DataTypes.STRING
    },
    discount_value : {
        type : DataTypes.STRING
    },
    retrieval_date : {
        type : DataTypes.STRING
    },
    progress : {
        type : DataTypes.STRING
    },
    typeAutoNumber : {
        type : DataTypes.INTEGER
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    refresh_bank : {
        type : DataTypes.BOOLEAN
    },
    transactionType : {
        type : DataTypes.TEXT
    },
    error_bank : {
        type : DataTypes.TEXT
    },
    error_status : {
        type : DataTypes.TEXT
    },
    changeJournal : {
        type: DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});


JournalGroup.belongsTo(CompanyInformation);
JournalVoucher.belongsTo(JournalGroup,{ onDelete : 'cascade'});
JournalGroup.belongsTo(JournalGroup,{ onDelete : 'cascade'});
JournalGroup.belongsTo(DelayTime,{onDelete:'cascade'})
JournalGroup.hasMany(JournalVoucher,{ foreignKey : 'journalGroupId'});
export default JournalGroup;