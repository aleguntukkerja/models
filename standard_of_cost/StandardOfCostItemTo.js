// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const StandardOfCostItemTo = db.define('standard_of_cost_item_to', {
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
    standardOfCostToId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default StandardOfCostItemTo;