import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransJv from "./CompareTransJv.js";

const CompareFieldTransJv = db.define('compare_field_trans_jv',{
    valueA : {
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    },
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING 
    },
    isMismatch : {
        type : DataTypes.BOOLEAN
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

CompareFieldTransJv.belongsTo(CompareTransJv,{ onDelete : 'cascade'});
CompareTransJv.hasMany(CompareFieldTransJv);
export default CompareFieldTransJv;