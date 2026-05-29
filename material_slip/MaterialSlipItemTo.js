// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const MaterialSlipItemTo = db.define('material_slip_item_to', {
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
    itemUnitName: {
        type: DataTypes.STRING
    },
    warehouseName: {
        type: DataTypes.STRING
    },
    priceTotal: {
        type: DataTypes.STRING
    },
    materialSlipToId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default MaterialSlipItemTo;