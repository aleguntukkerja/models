import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import Receipt_Group from "./Receipt_Group.js";
const { dataType } = Sequelize;

const DB_Receipt = db.define('db_receipt',{
    db_alias : {
        type : DataTypes.STRING
    },
    db_id : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
});

DB_Receipt.belongsTo(Receipt_Group)
Receipt_Group.hasMany(DB_Receipt, {foreignKey : 'receiptGroupId'});
export default DB_Receipt;


