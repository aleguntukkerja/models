import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import RollOverGroup from "./RollOverGroup.js";

const RollOver = db.define('roll_over', {
    number: {
        type: DataTypes.STRING
    },
    jobOrderNumber: {
        type: DataTypes.STRING 
    },
    rollOverType: {
        type: DataTypes.ENUM(['ACCOUNT', 'ITEM'])
    },
    transDate: {
        type: DataTypes.STRING
    },
    branchId: {
        type: DataTypes.STRING
    },
    branchName: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
    },
    status: {
        type: DataTypes.INTEGER
    },
    error_status: {
        type: DataTypes.TEXT('long')
    }, 
    description: {
        type: DataTypes.TEXT('long')
    },
    botName: {
        type: DataTypes.STRING
    },
    currencyCode: {
        type: DataTypes.STRING
    },
}, {
    freezeTableName: true
})

RollOver.belongsTo(RollOverGroup, { onDelete: 'CASCADE' })
RollOverGroup.hasMany(RollOver);
export default RollOver;