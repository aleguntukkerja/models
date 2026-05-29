// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";
const {dataType} = Sequelize;

const WorkOrderExpense = db.define('work_order_expense', {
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
    standardCost: {
        type: DataTypes.STRING
    },
    totalStandardCost: {
        type: DataTypes.STRING
    },
    processCategoryName: {
        type: DataTypes.STRING
    },
    notes: {
        type: DataTypes.STRING
    },
    department: {
        type: DataTypes.STRING
    },
    project: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    charField1: {
        type: DataTypes.TEXT('long')
    },
    charField2: {
        type: DataTypes.TEXT('long')
    },
    charField3: {
        type: DataTypes.TEXT('long')
    },
    charField4: {
        type: DataTypes.TEXT('long')
    },
    charField5: {
        type: DataTypes.TEXT('long')
    },
    charField6: {
        type: DataTypes.TEXT('long')
    },
    charField7: {
        type: DataTypes.TEXT('long')
    },
    charField8: {
        type: DataTypes.TEXT('long')
    },
    charField9: {
        type: DataTypes.TEXT('long')
    },
    charField10: {
        type: DataTypes.TEXT('long')
    },
    dataClassification1: {
        type: DataTypes.TEXT('long')
    },
    dataClassification2: {
        type: DataTypes.TEXT('long')
    },
    dataClassification3: {
        type: DataTypes.TEXT('long')
    },
    dataClassification4: {
        type: DataTypes.TEXT('long')
    },
    dataClassification5: {
        type: DataTypes.TEXT('long')
    },
    dataClassification6: {
        type: DataTypes.TEXT('long')
    },
    dataClassification7: {
        type: DataTypes.TEXT('long')
    },
    dataClassification8: {
        type: DataTypes.TEXT('long')
    },
    dataClassification9: {
        type: DataTypes.TEXT('long')
    },
    dataClassification10: {
        type: DataTypes.TEXT('long')
    },
    workOrderId: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default WorkOrderExpense;