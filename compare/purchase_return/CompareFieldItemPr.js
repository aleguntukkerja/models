import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemPr from "./CompareItemPr.js";

const CompareFieldItemPr = db.define('compare_field_item_pr',{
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

CompareFieldItemPr.belongsTo(CompareItemPr,{ onDelete : 'cascade'});
CompareItemPr.hasMany(CompareFieldItemPr)
export default CompareFieldItemPr;
