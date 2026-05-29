import db from "../../config/Database.js";
import { DataTypes } from "sequelize"
import PurchaseReturnGroup from "./PurchaseReturnGroup.js";


const PurchaseReturn = db.define('purchase_return', {
  vendorNo: {
    type: DataTypes.STRING
  },
  vendorName: {
    type: DataTypes.STRING
  },
  returnType: {
    type: DataTypes.STRING
  },
  taxDate: {
    type: DataTypes.STRING
  },
  taxNumber: {
    type: DataTypes.STRING
  },
  branchId: {
    type: DataTypes.STRING
  },
  branchName: {
    type: DataTypes.STRING
  },
  cashDiscPercent: {
    type: DataTypes.STRING
  },
  cashDiscount: {
    type: DataTypes.STRING
  },
  currencyCode: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT('long')
  },
  fiscalRate: {
    type: DataTypes.STRING
  },
  totalAmount: {
    type: DataTypes.STRING
  },
  fobName: {
    type: DataTypes.STRING
  },
  inclusiveTax: {
    type: DataTypes.BOOLEAN
  },
  invoiceNumber: {
    type: DataTypes.STRING
  },
  number: {
    type: DataTypes.STRING
  },
  paymentTermName: {
    type: DataTypes.STRING
  },
  returnDownPayment: {
    type: DataTypes.STRING
  },
  rate: {
    type: DataTypes.STRING
  },
  returnDocumentNumber: {
    type: DataTypes.STRING
  },
  receiveItemNumber: {
    type: DataTypes.STRING
  },
  taxable: {
    type: DataTypes.BOOLEAN
  },
  toAddress: {
    type: DataTypes.STRING
  },
  transDate: {
    type: DataTypes.STRING
  },
  shipmentName: {
    type: DataTypes.STRING
  },
  transDateFormat: {
    type: DataTypes.DATE
  },
  typeAutoNumber: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.INTEGER
  },
  error_status: {
    type: DataTypes.TEXT('long')
  },
  botName: {
    type: DataTypes.STRING
  },
}, {
  freezeTableName: true
})

PurchaseReturn.belongsTo(PurchaseReturnGroup, { onDelete: "CASCADE", onUpdate: "CASCADE" })
PurchaseReturnGroup.hasMany(PurchaseReturn);
export default PurchaseReturn;