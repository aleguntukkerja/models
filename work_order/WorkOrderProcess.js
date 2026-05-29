// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";
const {dataType} = Sequelize;

const WorkOrderProcess = db.define('work_order_process', {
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

export default WorkOrderProcess;