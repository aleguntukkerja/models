import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import SalesOrderTo from "./SalesOrderTo.js";

const SalesOrderExpenseTo = db.define('sales_order_expense_to', {
    accountNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    accountName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    expenseName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    expenseNote: {
        type: DataTypes.STRING,
        allowNull: true
    },
    salesQuotationNumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    departmentName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    expenseAmount: {
        type: DataTypes.STRING,
        allowNull: true
    },
    projectNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    aolId: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification1Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification2Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification3Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification4Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification5Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification6Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification7Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification8Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification9Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification10Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    freezeTableName: true
});

SalesOrderExpenseTo.belongsTo(SalesOrderTo,{onDelete:'CASCADE'});
SalesOrderTo.hasMany(SalesOrderExpenseTo);
export default SalesOrderExpenseTo;