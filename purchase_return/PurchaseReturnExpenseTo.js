import db from "../../config/Database";
import { DataTypes } from "sequelize";
import PurchaseReturnTo from "./PurchaseReturnTo";

const PurchaseReturnExpenseTo = db.define('purchase_return_expense_to', {
  accountNo: {
    type: DataTypes.STRING
  },
  accountName: {
    type: DataTypes.STRING
  },
  expenseName: {
    type: DataTypes.STRING
  },
  expenseAmount: {
    type: DataTypes.INTEGER
  },
  salesOrderNumber: {
    type: DataTypes.STRING
  },
  departmentName: {
    type: DataTypes.STRING
  },
  purchaseOrderNumber: {
    type: DataTypes.STRING,
  },
  purchaseRequisitionNumber: {
    type: DataTypes.STRING,
  },
  projectNo: {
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
}, {
  freezeTableName: true
})

PurchaseReturnExpenseTo.belongsTo(PurchaseReturnTo, { onDelete: 'CASCADE' })
PurchaseReturnTo.hasMany(PurchaseReturnExpenseTo);
export default PurchaseReturnExpenseTo;