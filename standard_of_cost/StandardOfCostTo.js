import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import StandardOfCost from "./StandardOfCost";

const StandardOfCostTo = db.define('standard_of_cost_to',{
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
    botId: {
        type: DataTypes.INTEGER
    },
    botName: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    companyId: {
        type: DataTypes.INTEGER
    },
},{
    freezeTableName : true
})

StandardOfCostTo.belongsTo(StandardOfCost,{ onDelete : 'cascade'})

export default StandardOfCostTo;