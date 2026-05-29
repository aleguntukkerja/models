import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareDetailInvoice from "./CompareDetailInvoice.js";

const CompareDetailDiscount = db.define('compare_detail_discount',{
    accountNoA : {
        type : DataTypes.STRING
    },
    accountNoB : {
        type : DataTypes.STRING
    },
    discountAccountNameA : {
        type : DataTypes.STRING
    },
    discountAccountNameB : {
        type : DataTypes.STRING
    },
    amountA : {
        type : DataTypes.STRING
    },
    amountB : {
        type : DataTypes.STRING
    },
    departmentNameA : {
        type : DataTypes.STRING
    },
    departmentNameB : {
        type : DataTypes.STRING
    },
    discountNotesA : {
        type : DataTypes.STRING
    },
    discountNotesB : {
        type : DataTypes.STRING
    },
    projectNoA : {
        type : DataTypes.STRING
    },
    projectNoB : {
        type : DataTypes.STRING
    },
    idA : {
        type : DataTypes.BIGINT
    },
    idB : {
        type : DataTypes.BIGINT
    },
    type : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

CompareDetailDiscount.belongsTo(CompareDetailInvoice,{ onDelete : 'cascade'});
export default CompareDetailDiscount;