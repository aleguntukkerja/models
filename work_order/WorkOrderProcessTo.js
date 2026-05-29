// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";
const {dataType} = Sequelize;

const WorkOrderProcessTo = db.define('work_order_process_to', {
    subCon: {
        type: DataTypes.STRING
    },
    instruction: {
        type: DataTypes.STRING
    },
    sortNumber: {
        type: DataTypes.STRING
    },
    processCategoryName: {
        type: DataTypes.STRING
    },
    workOrderId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default WorkOrderProcessTo;