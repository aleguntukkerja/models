import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import MaterialSlip from "./MaterialSlip";

const MaterialSlipTo = db.define('material_slip_to',{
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
    materialSlipType: {
        type: DataTypes.STRING
    },
    workOrderNumber: {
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

MaterialSlipTo.belongsTo(MaterialSlip,{ onDelete : 'cascade'})

export default MaterialSlipTo;