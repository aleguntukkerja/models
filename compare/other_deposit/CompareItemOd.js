import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransOd from "./CompareTransOd.js";

const CompareItemOd = db.define('compare_item_od',{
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

CompareItemOd.belongsTo(CompareTransOd,{ onDelete : 'cascade'});
CompareTransOd.hasMany(CompareItemOd);
export default CompareItemOd;
