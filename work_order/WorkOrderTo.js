import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import WorkOrder from "./WorkOrder";
import WorkOrderProcessTo from "./WorkOrderProcessTo.js";

const WorkOrderTo = db.define('work_order_to',{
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
    itemNo: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
    },
    quantity: {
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
    suspended: {
        type: DataTypes.STRING
    },
    secondQualityProduct: {
        type: DataTypes.TEXT
    },
    billOfMaterialNo: {
        type: DataTypes.STRING
    },
    manufactureOrderNo: {
        type: DataTypes.STRING
    },
    workOrderType: {
        type: DataTypes.STRING
    },
    startDate: {
        type: DataTypes.STRING
    },
    endDate: {
        type: DataTypes.STRING
    },
    workAccountNo: {
        type: DataTypes.STRING
    },
    varianceAccountNo: {
        type: DataTypes.STRING
    },
    manualClosed: {
        type: DataTypes.STRING
    },
    manualFinalDate: {
        type: DataTypes.STRING
    },
    totalMaterial: {
        type: DataTypes.STRING
    },
    totalExpense: {
        type: DataTypes.STRING
    },
    totalAmount: {
        type: DataTypes.STRING
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    typeAutonumberName: {
        type: DataTypes.STRING
    },
    charField1: {
        type: DataTypes.STRING
    },
    charField2: {
        type: DataTypes.STRING
    },
    charField3: {
        type: DataTypes.STRING
    },
    charField4: {
        type: DataTypes.STRING
    },
    charField5: {
        type: DataTypes.STRING
    },
    charField6: {
        type: DataTypes.STRING
    },
    charField7: {
        type: DataTypes.STRING
    },
    charField8: {
        type: DataTypes.STRING
    },
    charField9: {
        type: DataTypes.STRING
    },
    charField10: {
        type: DataTypes.STRING
    },
    numericField1: {
        type: DataTypes.STRING
    },
    numericField2: {
        type: DataTypes.STRING
    },
    numericField3: {
        type: DataTypes.STRING
    },
    numericField4: {
        type: DataTypes.STRING
    },
    numericField5: {
        type: DataTypes.STRING
    },
    numericField6: {
        type: DataTypes.STRING
    },
    numericField7: {
        type: DataTypes.STRING
    },
    numericField8: {
        type: DataTypes.STRING
    },
    numericField9: {
        type: DataTypes.STRING
    },
    numericField10: {
        type: DataTypes.STRING
    },
    dateField1: {
        type: DataTypes.STRING
    },
    dateField2: {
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

WorkOrderTo.belongsTo(WorkOrder,{ onDelete : 'cascade'})
WorkOrderTo.hasMany(WorkOrderProcessTo, { onDelete: 'cascade' });
WorkOrderProcessTo.belongsTo(WorkOrderTo);

export default WorkOrderTo;