import { DataTypes } from "sequelize";
import db from "../../config/Database";
import SalesOrder from "./SalesOrder";

const SalesOrderTo = db.define('sales_order_to', {
  aolId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  number: {
    type: DataTypes.STRING,
    allowNull: true
  },
  customerNo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  customerName: {
    type: DataTypes.STRING
  },
  transDate: {
    type: DataTypes.STRING,
    allowNull: true
  },
  totalAmount: {
    type: DataTypes.STRING,
    allowNull: true
  },
  branchId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  branchName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  cashDiscPercent: {
    type: DataTypes.STRING,
    allowNull: true
  },
  cashDiscount: {
    type: DataTypes.STRING,
    allowNull: true
  },
  currencyCode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true
  },
  fobName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  inclusiveTax: {
    type: DataTypes.BOOLEAN,
    allowNull: true
  },
  paymentTermName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  poNumber: {
    type: DataTypes.STRING,
    allowNull: true
  },
  rate: {
    type: DataTypes.STRING,
    allowNull: true
  },
  shipDate: {
    type: DataTypes.STRING,
    allowNull: true
  },
  shipmentName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  taxable: {
    type: DataTypes.BOOLEAN,
    allowNull: true
  },
  toAddress: {
    type: DataTypes.STRING,
    allowNull: true
  },
  typeAutoNumber: {
    type: DataTypes.STRING,
    allowNull: true
  },
}, {
  freezeTableName: true
})

SalesOrderTo.belongsTo(SalesOrder, { onDelete: 'CASCADE' })
SalesOrder.hasMany(SalesOrderTo);
export default SalesOrderTo;