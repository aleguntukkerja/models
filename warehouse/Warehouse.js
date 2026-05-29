import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import AolSession from "../bot/AolSession.js";
import WarehouseItem from "./WarehouseItem.js"

const { dataType } = Sequelize;


const Warehouse  = db.define('warehouse',{
    code : {
        type : DataTypes.STRING
    },
    company_id : {
        type : DataTypes.INTEGER
    },
    db_from : {
        type :  DataTypes.STRING
    },
    db_from_id : {
        type :  DataTypes.INTEGER
    },
    bot_from : {
        type : DataTypes.INTEGER
    },
    aolHasBot_from : {
        type : DataTypes.INTEGER
    },
    db_to : {
        type :  DataTypes.STRING
    },
    db_to_id : {
        type :  DataTypes.INTEGER
    },
    bot_to : {
        type : DataTypes.INTEGER
    },
    aolHasBot_to : {
        type : DataTypes.INTEGER
    },
    is_status : {
        type :  DataTypes.INTEGER
    },
    createdAt : {
        type : DataTypes.DATE
    },
    db_sync : {
        type : DataTypes.INTEGER
    },
    error_message: {
        type: DataTypes.TEXT('long')
    }

},{
    freezeTableName : true
});

Warehouse.belongsTo(AolSession);
Warehouse.hasMany(WarehouseItem,{ foreignKey : 'warehouse_id'});

export default Warehouse;