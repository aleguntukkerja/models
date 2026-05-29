import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemDo from "./CompareItemDo.js";

const CompareFieldItemDo = db.define('compare_field_item_do',{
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

CompareFieldItemDo.belongsTo(CompareItemDo,{ onDelete : 'cascade'});
CompareItemDo.hasMany(CompareFieldItemDo)
export default CompareFieldItemDo;
