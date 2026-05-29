import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime";
import MaterialSlip from "./MaterialSlip.js";

// Status:
// - 0 pending,
// - 1 success,
// - 2 on progress,
// - 3 failed,
// - 4 fartial failed
const MaterialSlipGroup = db.define('material_slip_group', {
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

MaterialSlipGroup.belongsTo(CompanyInformation);
MaterialSlip.belongsTo(MaterialSlipGroup);
MaterialSlipGroup.belongsTo(MaterialSlipGroup, {onDelete: 'cascade'});
MaterialSlipGroup.belongsTo(DelayTime);
MaterialSlipGroup.hasMany(MaterialSlip, {foreignKey: 'materialSlipGroupId'});

export default MaterialSlipGroup;