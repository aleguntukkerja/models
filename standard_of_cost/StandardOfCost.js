import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import StandardOfCostItem from "./StandardOfCostItem.js";

const StandardOfCost = db.define('standard_of_cost', {
    error_line: {
        type: DataTypes.TEXT('long')
    },
    aolId: {
        type: DataTypes.INTEGER
    },
    branchId: {
        type: DataTypes.STRING
    },
    branchName: {
        type: DataTypes.STRING
    },
    number: {
        type: DataTypes.STRING
    },
    transDate: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    typeAutonumberName: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    companyId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
})

StandardOfCost.hasMany(StandardOfCostItem, { onDelete: 'cascade' });
StandardOfCostItem.belongsTo(StandardOfCost);

export default StandardOfCost;