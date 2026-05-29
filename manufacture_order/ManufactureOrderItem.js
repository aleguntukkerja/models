// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const ManufactureOrderItem = db.define('manufacture_order_item', {
    billOfMaterialNumber: {
        type: DataTypes.STRING
    },
    quantity: {
        type: DataTypes.STRING
    },
    statusItem: {
        type: DataTypes.STRING
    },
    salesOrderNumber: {
        type: DataTypes.STRING
    },
    salesOrderId: {
        type: DataTypes.STRING
    },
    itemCode: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
    },
    startDate: {
        type : DataTypes.STRING
    },
    endDate: {
        type : DataTypes.STRING
    },
    manufactureOrderId: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default ManufactureOrderItem;