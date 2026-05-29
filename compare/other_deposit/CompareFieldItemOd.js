import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemOd from "./CompareItemOd.js";

const CompareFieldItemOd = db.define('compare_field_item_od',{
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

CompareFieldItemOd.belongsTo(CompareItemOd,{ onDelete : 'cascade'});
CompareItemOd.hasMany(CompareFieldItemOd)
export default CompareFieldItemOd;
