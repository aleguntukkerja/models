import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemJc from "./CompareItemJc.js";

const CompareFieldItemJc = db.define('compare_field_item_jc',{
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

CompareFieldItemJc.belongsTo(CompareItemJc,{ onDelete : 'cascade'});
CompareItemJc.hasMany(CompareFieldItemJc)
export default CompareFieldItemJc;
