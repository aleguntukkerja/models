import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransOp from "./CompareTransOp.js";

const CompareItemOp = db.define('compare_item_op',{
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

CompareItemOp.belongsTo(CompareTransOp,{ onDelete : 'cascade'});
CompareTransOp.hasMany(CompareItemOp);
export default CompareItemOp;
