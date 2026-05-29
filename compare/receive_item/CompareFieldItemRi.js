import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemRi from "./CompareItemRi.js";

const CompareFieldItemRi = db.define('compare_field_item_ri',{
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

CompareFieldItemRi.belongsTo(CompareItemRi,{ onDelete : 'cascade'});
CompareItemRi.hasMany(CompareFieldItemRi)
export default CompareFieldItemRi;
