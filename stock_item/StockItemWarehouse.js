import db from "../../config/Database.js"
import { DataTypes } from "sequelize"
import StockItemDatabase from "./StockITemDatabase.js";

const StockItemWarehouse = db.define('stock_item_warehouse', {
  warehouse: {
    type: DataTypes.STRING,
    allowNull: true
  },
  balance: {
    type: DataTypes.TEXT('long'),
    allowNull: true
  },
  quantityAll: {
    type: DataTypes.STRING,
    allowNull: true
  },
  balanceUnit: {
    type: DataTypes.STRING
  },
  currencyCode: {
    type: DataTypes.STRING
  },
  cogs: {
    type: DataTypes.TEXT('long'),
    allowNull: true
  },
  costOfValue: {
    type: DataTypes.TEXT('long'),
    allowNull: true
  },
}, {
  freezeTableName: true
})


StockItemWarehouse.belongsTo(StockItemDatabase, { onDelete: 'CASCADE' })
StockItemDatabase.hasMany(StockItemWarehouse);
export default StockItemWarehouse;