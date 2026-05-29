import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import FinishedGoodSlip from "./FinishedGoodSlip";

const FinishedGoodSlipTo = db.define('finished_good_slip_to',{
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
        type: DataTypes.TEXT('long')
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

FinishedGoodSlipTo.belongsTo(FinishedGoodSlip,{ onDelete : 'cascade'})

export default FinishedGoodSlipTo;