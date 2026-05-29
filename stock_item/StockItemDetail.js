import db from "../../config/Database";
import { DataTypes } from "sequelize";
import StockItemGroup from "./StockItemGroup";

const StockItemDetail = db.define('stock_item_detail', {
  itemNo: {
    allowNull: true,
    type: DataTypes.STRING
  },
  itemName: {
    allowNull: true,
    type: DataTypes.STRING
  },
  databaseList: {
    allowNull: true,
    type: DataTypes.TEXT('long')
  },
  quantityAll: {
    allowNull: true,
    type: DataTypes.STRING
  },
  currencyCode: {
    allowNull: true,
    type: DataTypes.STRING
  },
  cogs: {
    allowNull: true,
    type: DataTypes.STRING
  },
  costOfValue: {
    allowNull: true,
    type: DataTypes.STRING
  },
}, {
  freezeTableName: true
})

StockItemDetail.belongsTo(StockItemGroup, { onDelete: 'CASCADE' });
StockItemGroup.hasMany(StockItemDetail);
export default StockItemDetail;