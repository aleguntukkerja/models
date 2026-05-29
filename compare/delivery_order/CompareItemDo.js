import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransDo from "./CompareTransDo.js";

const CompareItemDo = db.define('compare_item_do',{
    itemNameA : {
        type : DataTypes.STRING
    },
    itemNoA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    itemNameB : {
        type : DataTypes.STRING
    },
    itemNoB : {
        type : DataTypes.STRING
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    aolIdA : {
        type : DataTypes.INTEGER
    },
    aolIdB : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

CompareItemDo.belongsTo(CompareTransDo,{ onDelete : 'cascade'});
CompareTransDo.hasMany(CompareItemDo);
export default CompareItemDo;
