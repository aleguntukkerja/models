import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import PurchaseRequisition from "./PurchaseRequisition.js";

const PurchaseRequisitionTo = db.define('purchase_requisition_to', {
    number: {
        type: DataTypes.STRING
    },
    transDate: {
        type: DataTypes.STRING
    },
    branchId: {
        type: DataTypes.STRING
    },
    branchName: {
        type: DataTypes.STRING
    },
    saveAsStatusType: {
        type: DataTypes.STRING
    },
    requisitionType: {
        type: DataTypes.STRING
    },
    currencyCode: {
        type: DataTypes.STRING
    },
    taxable: {
        type: DataTypes.BOOLEAN
    },
    inclusiveTax: {
        type: DataTypes.BOOLEAN
    },
    description: {
        type: DataTypes.STRING
    },
    typeAutoNumber: {
        type: DataTypes.STRING
    },
    warehouseName: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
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
    aolId : {
        type: DataTypes.INTEGER
    }
}, {
    freezeTableName: true
})

PurchaseRequisitionTo.belongsTo(PurchaseRequisition, { onDelete: 'CASCADE' });
PurchaseRequisition.hasMany(PurchaseRequisitionTo);
export default PurchaseRequisitionTo;