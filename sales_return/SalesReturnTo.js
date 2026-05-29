import db from "../../config/Database.js";
import {DataTypes} from "sequelize"
import SalesReturn from "./SalesReturn.js";


const SalesReturnTo = db.define('sales_return_to',{
    customerNo: {
        type: DataTypes.STRING
      },
      customerName: {
        type: DataTypes.STRING
      },
      returnType : {
        type: DataTypes.STRING
      },
      taxDate : { 
        type: DataTypes.STRING
      },
      taxNumber : {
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
      deliveryOrderNumber: {
        type: DataTypes.STRING
      },
      description: {
        type: DataTypes.STRING
      },
      fiscalRate : {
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
      rate: { 
        type: DataTypes.STRING
      },
      returnStatusType: {
        type: DataTypes.STRING
      },
      shipmentName: {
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
      shipDate: {
        type: DataTypes.STRING
      },
      transDateFormat: {
        type: DataTypes.DATE
      },
      typeAutoNumber: {
        type: DataTypes.STRING
      },
      returnDocumentNumber : {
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
},{
    freezeTableName: true
})

SalesReturnTo.belongsTo(SalesReturn , {onDelete : "CASCADE",onUpdate : "CASCADE"})
SalesReturn.hasMany(SalesReturnTo);
export default SalesReturnTo;