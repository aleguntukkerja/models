import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemPo from "./CompareItemPo.js";

const CompareFieldItemPo = db.define('compare_field_item_po',{
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    valueA : {
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

CompareFieldItemPo.belongsTo(CompareItemPo,{ onDelete : 'cascade'});
CompareItemPo.hasMany(CompareFieldItemPo)
export default CompareFieldItemPo;
