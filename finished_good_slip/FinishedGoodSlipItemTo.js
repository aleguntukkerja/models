// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const FinishedGoodSlipItemTo = db.define('finished_good_slip_item_to', {
    portion: {
        type: DataTypes.STRING
    },
    quantity: {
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
    warehouseName: {
        type: DataTypes.STRING
    },
    warehouseId: {
        type: DataTypes.STRING
    },
    finishedGoodSlipToId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default FinishedGoodSlipItemTo;