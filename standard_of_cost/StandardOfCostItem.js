// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const StandardOfCostItem = db.define('standard_of_cost_item', {
    itemCode: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
    },
    price: {
        type: DataTypes.STRING
    },
    standardOfCostId: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default StandardOfCostItem;