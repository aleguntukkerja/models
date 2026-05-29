import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime";
import FinishedGoodSlip from "./FinishedGoodSlip.js";

// Status:
// - 0 pending,
// - 1 success,
// - 2 on progress,
// - 3 failed,
// - 4 fartial failed
const FinishedGoodSlipGroup = db.define('finished_good_slip_group', {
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

FinishedGoodSlipGroup.belongsTo(CompanyInformation);
FinishedGoodSlip.belongsTo(FinishedGoodSlipGroup);
FinishedGoodSlipGroup.belongsTo(FinishedGoodSlipGroup, {onDelete: 'cascade'});
FinishedGoodSlipGroup.belongsTo(DelayTime);
FinishedGoodSlipGroup.hasMany(FinishedGoodSlip, {foreignKey: 'finishedGoodSlipGroupId'});

export default FinishedGoodSlipGroup;