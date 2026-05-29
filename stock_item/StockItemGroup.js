import db from "../../config/Database.js"
import { DataTypes } from "sequelize"
import CompanyInformation from "../CompanyInformation.js";


const StockItemGroup = db.define('stock_item_group', {
    no_setting: {
        type: DataTypes.STRING,
        allowNull: true
    },
    databaseList: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    error_status: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    status: {
        type: DataTypes.INTEGER
    },
    startDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    listBotId: {
        type: DataTypes.STRING,
        allowNull: true
    },
    grandTotalCogs: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
},{
    freezeTableName: true
})

StockItemGroup.belongsTo(CompanyInformation)
export default StockItemGroup;
