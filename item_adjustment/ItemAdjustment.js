import db from "../../config/Database";
import { DataTypes } from "sequelize";
import ItemAdjustmentGroup from "./ItemAdjustmentGroup";

const ItemAdjustment = db.define('item_adjustment', {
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
  transDateFormat: {
    type: DataTypes.DATE
  },
  currencyCode : {
    type: DataTypes.STRING
  },
  branchId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  branchName: {
    type: DataTypes.STRING,
    allowNull: true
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
ItemAdjustment.belongsTo(ItemAdjustmentGroup, { onDelete: 'CASCADE' });
ItemAdjustmentGroup.hasMany(ItemAdjustment);
export default ItemAdjustment;