import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime";
import WorkOrder from "./WorkOrder.js";

// Status:
// - 0 pending,
// - 1 success,
// - 2 on progress,
// - 3 failed,
// - 4 fartial failed
const WorkOrderGroup = db.define('work_order_group', {
    no_setting: {
        type: DataTypes.STRING
    },
    order_type: {
        type: DataTypes.STRING
    },
    modul: {
        type: DataTypes.STRING
    },
    is_convert: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    startDate: {
        type: DataTypes.STRING
    },
    endDate: {
        type: DataTypes.STRING
    },
    db_from: {
        type: DataTypes.INTEGER
    },
    db_to: {
        type: DataTypes.INTEGER
    },
    branch: {
        type: DataTypes.TEXT('long')
    },
    has_bot_from: {
        type: DataTypes.STRING
    },
    has_bot_to: {
        type: DataTypes.STRING
    },
    retrieval_date: {
        type: DataTypes.STRING
    },
    progress: {
        type: DataTypes.STRING
    },
    error_status: {
        type: DataTypes.TEXT('long')
    },
    manualNumber: {
        type: DataTypes.STRING
    },
    typeAutoNumber: {
        type: DataTypes.BIGINT
    },
    typeAutoNumberName: {
        type: DataTypes.STRING
    },
    userId: {
        type: DataTypes.INTEGER
    },
    delayTimeId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

WorkOrderGroup.belongsTo(CompanyInformation);
WorkOrder.belongsTo(WorkOrderGroup);
WorkOrderGroup.belongsTo(WorkOrderGroup, {onDelete: 'cascade'});
WorkOrderGroup.belongsTo(DelayTime);
WorkOrderGroup.hasMany(WorkOrder, {foreignKey: 'workOrderGroupId'});

export default WorkOrderGroup;