import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemSi from "./CompareItemSi.js"
const CompareItemSerianNumber = db.define('compare_item_serial_number',{
    expiredDate_a : {
        type : DataTypes.STRING
    },
    aol_id_a : {
        type : DataTypes.INTEGER
    },
    quantity_a : {
        type : DataTypes.STRING
    },
    serialNumberNo_a : {
        type : DataTypes.STRING
    },
    expiredDate_b : {
        type : DataTypes.STRING
    },
    aol_id_b : {
        type : DataTypes.INTEGER
    },
    quantity_b : {
        type : DataTypes.STRING
    },
    type : {
        type : DataTypes.STRING
    },
    serialNumberNo_b : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
})

CompareItemSerianNumber.belongsTo(CompareItemSi,{ onDelete : 'cascade'});
CompareItemSi.hasMany(CompareItemSerianNumber)
export default CompareItemSerianNumber;