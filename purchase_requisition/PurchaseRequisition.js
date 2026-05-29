import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import PurchaseRequisitionGroup from "./PurchaseRequisitionGroup.js";

const PurchaseRequisition = db.define('purchase_requisition', {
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

PurchaseRequisition.belongsTo(PurchaseRequisitionGroup, { onDelete: 'CASCADE' });
PurchaseRequisitionGroup.hasMany(PurchaseRequisition);
export default PurchaseRequisition;