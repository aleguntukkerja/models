import {DataTypes} from "sequelize";
import db from "../../config/Database.js";

const ProcessStages = db.define('process_stages', {
    error_line: {
        type: DataTypes.TEXT('long')
    },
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
    instruction: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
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
    status: {
        type: DataTypes.INTEGER
    },
    companyId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
})

export default ProcessStages;