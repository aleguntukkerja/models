import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ProcessStages from "./ProcessStages";

const ProcessStagesTo = db.define('process_stages_to',{
    aolId: {
        type: DataTypes.INTEGER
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
    instruction: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    typeAutonumberName: {
        type: DataTypes.STRING
    },
    processStagesType: {
        type: DataTypes.STRING
    },
    processCategoryId: {
        type: DataTypes.STRING
    },
    processCategoryName: {
        type: DataTypes.STRING
    },
    workOrderNumber: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    itemNo: {
        type: DataTypes.STRING
    },
    quantity: {
        type: DataTypes.INTEGER
    },
    workTimeHours: {
        type: DataTypes.INTEGER
    },
    workTimeMinutes: {
        type: DataTypes.INTEGER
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
    processStagesId: {
        type: DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

ProcessStagesTo.belongsTo(ProcessStages,{ foreignKey: 'processStagesId', onDelete : 'cascade'})

export default ProcessStagesTo;