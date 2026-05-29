import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemSrt from "./CompareItemSrt.js";

const CompareFieldItemSrt = db.define('compare_field_item_srt',{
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

CompareFieldItemSrt.belongsTo(CompareItemSrt,{ onDelete : 'cascade'});
CompareItemSrt.hasMany(CompareFieldItemSrt)
export default CompareFieldItemSrt;
