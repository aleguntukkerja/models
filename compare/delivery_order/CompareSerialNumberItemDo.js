import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemDo from "./CompareItemDo";

const CompareSerialNumberItemDo = db.define('compare_serial_number_item_do',{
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

CompareSerialNumberItemDo.belongsTo(CompareItemDo,{ onDelete : 'cascade'});
CompareItemDo.hasMany(CompareSerialNumberItemDo);
export default CompareSerialNumberItemDo;
