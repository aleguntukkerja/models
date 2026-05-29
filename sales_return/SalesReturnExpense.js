import db from "../../config/Database";
import { DataTypes } from "sequelize";
import SalesReturn from "./SalesReturn";

const SalesReturnExpense = db.define('sales_return_expense', {
    accountNo: {
        type: DataTypes.STRING
    },
    accountName: {
        type: DataTypes.STRING
    }, 
    expenseAmount: {
        type: DataTypes.INTEGER
    },
    salesOrderNumber: {
        type: DataTypes.STRING
    },
    salesQuotationNumber: {
        type: DataTypes.STRING,
    },
    departmentName : {
        type: DataTypes.STRING
    },
    dataClassification1: {
        type: DataTypes.TEXT
    },
    dataClassification2: {
        type: DataTypes.TEXT
    },
    dataClassification3: {
        type: DataTypes.TEXT
    },
    dataClassification4: {
        type: DataTypes.TEXT
    },
    dataClassification5: {
        type: DataTypes.TEXT
    },
    dataClassification6: {
        type: DataTypes.TEXT
    },
    dataClassification7: {
        type: DataTypes.TEXT
    },
    dataClassification8: {
        type: DataTypes.TEXT
    },
    dataClassification9: {
        type: DataTypes.TEXT
    },
    dataClassification10: {
        type: DataTypes.TEXT
    },
    expenseNotes: {
        allowNull: true,
        type: DataTypes.TEXT('long')
    },
}, {
    freezeTableName: true
})
 
SalesReturnExpense.belongsTo(SalesReturn, { onDelete: 'CASCADE' })
SalesReturn.hasMany(SalesReturnExpense);
export default SalesReturnExpense;