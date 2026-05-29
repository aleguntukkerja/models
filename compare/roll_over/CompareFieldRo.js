import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransRo from "./CompareTransRo.js";

const CompareFieldRo = db.define('compare_field_ro',{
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

CompareFieldRo.belongsTo(CompareTransRo,{ onDelete : 'cascade'});
CompareTransRo.hasMany(CompareFieldRo);
export default CompareFieldRo;
