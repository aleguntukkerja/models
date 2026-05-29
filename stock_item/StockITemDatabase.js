import db from "../../config/Database";
import { DataTypes } from "sequelize";
import StockItemDetail from "./StockItemDetail";

const StockItemDatabase = db.define('stock_item_database', {
  database: {
    type: DataTypes.STRING,
    allowNull: true
  },
  quantityAll: {
    type: DataTypes.STRING
  },
  currencyCode: {
    type: DataTypes.STRING
  },
  cogs: {
    type: DataTypes.STRING,
    allowNull: true
  },
  costOfValue: {
    type: DataTypes.STRING,
    allowNull: true
  },
}, {
  freezeTableName: true
})
StockItemDatabase.belongsTo(StockItemDetail, { onDelete: 'CASCADE' });
StockItemDetail.hasMany(StockItemDatabase);
export default StockItemDatabase;