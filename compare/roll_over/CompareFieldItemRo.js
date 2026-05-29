import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemRo from "./CompareItemRo.js";

const CompareFieldItemRo = db.define('compare_field_item_ro',{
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

CompareFieldItemRo.belongsTo(CompareItemRo,{ onDelete : 'cascade'});
CompareItemRo.hasMany(CompareFieldItemRo)
export default CompareFieldItemRo;
