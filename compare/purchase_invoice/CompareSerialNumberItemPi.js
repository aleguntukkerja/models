import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemPi from "./CompareItemPi";

const CompareSerialNumberItemPi = db.define('compare_serial_number_item_pi',{
    serialNumberNoA : {
        type : DataTypes.STRING
    },
    expiredDateA : {
        type : DataTypes.STRING
    },
    quantityA : {
        type : DataTypes.STRING
    },
    serialNumberNoB : {
        type : DataTypes.STRING
    },
    expiredDateB : {
        type : DataTypes.STRING
    },
    quantityB : {
        type : DataTypes.STRING
    },
    isMismatchSerialNumberNo : {
        type : DataTypes.STRING
    },
    isMismatchExpiredDate : {
        type : DataTypes.STRING
    },
    isMismatchQuantity : {
        type : DataTypes.STRING
    },
    aolIdA : {
        type : DataTypes.INTEGER
    },
    aolIdB : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

CompareSerialNumberItemPi.belongsTo(CompareItemPi,{ onDelete : 'cascade'});
CompareItemPi.hasMany(CompareSerialNumberItemPi);
export default CompareSerialNumberItemPi;
