import db from "../../config/Database";
import { DataTypes } from "sequelize";
import SalesReturnTo from "./SalesReturnTo";

const SalesReturnExpenseTo = db.define('sales_return_expense_to',{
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
},{
    freezeTableName: true
})

SalesReturnExpenseTo.belongsTo(SalesReturnTo,{onDelete: 'CASCADE'})
SalesReturnTo.hasMany(SalesReturnExpenseTo);
export default SalesReturnExpenseTo;