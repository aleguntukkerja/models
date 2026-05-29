import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemSi from "./CompareItemSi.js";

const CompareFieldItemSi = db.define('compare_field_item_si',{
    valueA : {
        type : DataTypes.STRING
    },
    field : {
        type : DataTypes.STRING,
    },
    name : { 
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
});

CompareFieldItemSi.belongsTo(CompareItemSi,{ onDelete : 'cascade'});
CompareItemSi.hasMany(CompareFieldItemSi)
export default CompareFieldItemSi;