import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemPi from "./CompareItemPi.js";

const CompareFieldItemPi = db.define('compare_field_item_pi',{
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

CompareFieldItemPi.belongsTo(CompareItemPi,{ onDelete : 'cascade'});
CompareItemPi.hasMany(CompareFieldItemPi)
export default CompareFieldItemPi;
