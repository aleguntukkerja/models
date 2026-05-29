import db from "../../config/Database.js"
import { DataTypes } from "sequelize"
import StockItemWarehouse from "./StockItemWarehouse.js"


const StockItemSerialNumber = db.define('stock_item_serial_number', {
    aolId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    expiredDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    quantity: {
        type: DataTypes.STRING,
        allowNull: true
    },
    serialNumberNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    freezeTableName: true
})

StockItemSerialNumber.belongsTo(StockItemWarehouse)
StockItemWarehouse.hasMany(StockItemSerialNumber)
export default StockItemSerialNumber;
