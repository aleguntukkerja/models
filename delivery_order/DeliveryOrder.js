import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import DeliveryOrderGroup from "./DeliveryOrderGroup.js";

const DeliveryOrder = db.define('delivery_order', {
    aolId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    number: {
        type: DataTypes.STRING
    },
    customerNo: {
        type: DataTypes.STRING
    },
    customerName: {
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
    totalAmount: {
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
        type: DataTypes.STRING
    },
    fobName: {
        type: DataTypes.STRING
    },
    inclusiveTax: {
        type: DataTypes.BOOLEAN
    },
    paymentTermName: {
        type: DataTypes.STRING
    },
    poNumber: {
        type: DataTypes.STRING
    },
    rate: {
        type: DataTypes.STRING
    },
    shipDate: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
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
});

DeliveryOrder.belongsTo(DeliveryOrderGroup,{onDelete: 'CASCADE'});
DeliveryOrderGroup.hasMany(DeliveryOrder);

export default DeliveryOrder;