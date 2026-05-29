import db from "../../config/Database";
import { DataTypes } from "sequelize";
import ItemAdjustment from "./ItemAdjustment";

const ItemAdjustmentTo = db.define('item_adjustment_to', {
    number: {
        type: DataTypes.STRING,
        allowNull: true
    },
    adjustmentAccountNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    transDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    branchId: {
        type: DataTypes.STRING,
        allowNull: true
    },
    branchName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    currencyCode : {
        type: DataTypes.STRING
      },
    description: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.INTEGER
    },
    error_status: {
        type: DataTypes.TEXT('long')
    },
    botName: {
        type: DataTypes.STRING
    },
}, {
    freezeTableName: true
})
ItemAdjustmentTo.belongsTo(ItemAdjustment, { onDelete: 'CASCADE' });
export default ItemAdjustmentTo;