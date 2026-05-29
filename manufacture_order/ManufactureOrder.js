import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import ManufactureOrderItem from "./ManufactureOrderItem.js";

const ManufactureOrder = db.define('manufacture_order', {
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
    name: {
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
    statusTransaction: {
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

ManufactureOrder.hasMany(ManufactureOrderItem, { onDelete: 'cascade' });
ManufactureOrderItem.belongsTo(ManufactureOrder);

export default ManufactureOrder;