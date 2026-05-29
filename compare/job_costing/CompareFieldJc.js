import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransJc from "./CompareTransJc.js";

const CompareFieldJc = db.define('compare_field_jc',{
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    valueA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    valueB : {
        type : DataTypes.STRING
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

CompareFieldJc.belongsTo(CompareTransJc,{ onDelete : 'cascade'});
CompareTransJc.hasMany(CompareFieldJc);
export default CompareFieldJc;
