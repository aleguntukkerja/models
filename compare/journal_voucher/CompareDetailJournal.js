import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransJv from "./CompareTransJv.js";

const CompareDetailJournal = db.define('compare_detail_journal',{
    accountNoA : {
        type : DataTypes.STRING
    },
    accountNoB : {
        type : DataTypes.STRING
    },
    customerNoA : {
        type : DataTypes.STRING
    },
    customerNoB : {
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
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

CompareDetailJournal.belongsTo(CompareTransJv,{ onDelete : 'cascade'});
export default CompareDetailJournal;