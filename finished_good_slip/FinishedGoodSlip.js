import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import FinishedGoodSlipItem from "./FinishedGoodSlipItem.js";

const FinishedGoodSlip = db.define('finished_good_slip', {
    error_line: {
        type: DataTypes.TEXT('long')
    },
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
    workOrderNumber: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.STRING
    },
    transDate: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    typeAutonumberName: {
        type: DataTypes.STRING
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

FinishedGoodSlip.hasMany(FinishedGoodSlipItem, { onDelete: 'cascade' });
FinishedGoodSlipItem.belongsTo(FinishedGoodSlip);

export default FinishedGoodSlip;