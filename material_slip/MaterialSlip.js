import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import MaterialSlipItem from "./MaterialSlipItem.js";

const MaterialSlip = db.define('material_slip', {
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
    materialSlipType: {
        type: DataTypes.STRING
    },
    workOrderNumber: {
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
    status: {
        type: DataTypes.INTEGER
    },
    companyId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
})

MaterialSlip.hasMany(MaterialSlipItem, { onDelete: 'cascade' });
MaterialSlipItem.belongsTo(MaterialSlip);

export default MaterialSlip;