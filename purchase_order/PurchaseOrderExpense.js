import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrders from "./PurchaseOrders.js";

const PurchaseOrderExpense = db.define(
  "purchase_order_expenses",
  {
    expenseAccountCode: {
      type: DataTypes.STRING,
    },
    expenseAccountName: {
      type: DataTypes.STRING,
    },
    expenseAmount: {
      type: DataTypes.FLOAT,
    },
    expenseNotes: {
      type: DataTypes.TEXT('long'),
    },
    department: {
      type: DataTypes.STRING,
    },
    project: {
      type: DataTypes.STRING,
    },
    orderNo: {
      type: DataTypes.STRING,
    },
    dataClassification1: {
      type: DataTypes.TEXT,
    },
    dataClassification2: {
      type: DataTypes.TEXT,
    },
    dataClassification3: {
      type: DataTypes.TEXT,
    },
    dataClassification4: {
      type: DataTypes.TEXT,
    },
    dataClassification5: {
      type: DataTypes.TEXT,
    },
    dataClassification6: {
      type: DataTypes.TEXT,
    },
    dataClassification7: {
      type: DataTypes.TEXT,
    },
    dataClassification8: {
      type: DataTypes.TEXT,
    },
    dataClassification9: {
      type: DataTypes.TEXT,
    },
    dataClassification10: {
      type: DataTypes.TEXT,
    },
    description: {
      type: DataTypes.TEXT,
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    purchaseOrderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: PurchaseOrders,
        key: "id",
      },
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

PurchaseOrderExpense.belongsTo(PurchaseOrders, {
  foreignKey: "purchaseOrderId",
  onDelete: 'CASCADE'
});
PurchaseOrders.hasMany(PurchaseOrderExpense, {
  foreignKey: "purchaseOrderId",
  onDelete: "CASCADE",
});

export default PurchaseOrderExpense;
