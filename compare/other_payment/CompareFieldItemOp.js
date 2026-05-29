import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareItemOp from "./CompareItemOp.js";

const CompareFieldItemOp = db.define('compare_field_item_op',{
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

CompareFieldItemOp.belongsTo(CompareItemOp,{ onDelete : 'cascade'});
CompareItemOp.hasMany(CompareFieldItemOp)
export default CompareFieldItemOp;
