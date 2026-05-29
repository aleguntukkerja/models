import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import DeliveryOrder from "./DeliveryOrder.js";

const DeliveryOrderTo = db.define('delivery_order_to', {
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
    botName: {
        type: DataTypes.STRING
    },
}, {
    freezeTableName: true
});


DeliveryOrderTo.belongsTo(DeliveryOrder, { onDelete: 'CASCADE' });
export default DeliveryOrderTo;