// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const MaterialSlipItem = db.define('material_slip_item', {
    itemCode: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    quantity: {
        type: DataTypes.STRING
    },
    unit: {
        type: DataTypes.STRING
    },
    unitPrice: {
        type: DataTypes.STRING
    },
    priceTotal: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
    },
    warehouseName: {
        type: DataTypes.STRING
    },
    materialSlipId: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default MaterialSlipItem;