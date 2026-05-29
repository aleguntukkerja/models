// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const SalesQuotationExpense = db.define('sales_quotation_expense', {
    accountNo: {
        type: DataTypes.STRING
    },
    expenseName: {
        type: DataTypes.STRING
    },
    expenseNotes: {
        type: DataTypes.STRING
    },
    expenseAmount: {
        type: DataTypes.STRING
    },
    departmentName: {
        type: DataTypes.STRING
    },
    projectNo: {
        type: DataTypes.STRING
    },
    dataClassification1Name: {
        type: DataTypes.STRING
    },
    dataClassification2Name: {
        type: DataTypes.STRING
    },
    dataClassification3Name: {
        type: DataTypes.STRING
    },
    dataClassification4Name: {
        type: DataTypes.STRING
    },
    dataClassification5Name: {
        type: DataTypes.STRING
    },
    dataClassification6Name: {
        type: DataTypes.STRING
    },
    dataClassification7Name: {
        type: DataTypes.STRING
    },
    dataClassification8Name: {
        type: DataTypes.STRING
    },
    dataClassification9Name: {
        type: DataTypes.STRING
    },
    dataClassification10Name: {
        type: DataTypes.STRING
    },
    salesQuotationId: {
        type: DataTypes.INTEGER
    },
    // error_line: {
    //     type: DataTypes.INTEGER
    // },
}, {
    freezeTableName: true
});

export default SalesQuotationExpense;