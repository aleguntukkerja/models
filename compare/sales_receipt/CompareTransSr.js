import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderSr from "./CompareOrderSr.js";

const CompareTransSr = db.define('compare_trans_sr',{
    sr_number_a : {
        type : DataTypes.STRING
    },
    sr_number_b : {
        type : DataTypes.STRING
    },
    idA : {
        type : DataTypes.BIGINT
    },
    idB : {
        type : DataTypes.BIGINT
    },
    customerNoA : {
        type : DataTypes.STRING
    },
    customerNoB : {
        type : DataTypes.STRING
    },
    branchNameA : {
        type : DataTypes.STRING
    },
    errorA : {
        type : DataTypes.TEXT
    },
    errorB : {
        type : DataTypes.TEXT
    },
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

CompareTransSr.belongsTo(CompareOrderSr,{ onDelete : 'cascade'});
export default CompareTransSr;