import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransRi from "./CompareTransRi.js";

const CompareFieldRi = db.define('compare_field_ri',{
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

CompareFieldRi.belongsTo(CompareTransRi,{ onDelete : 'cascade'});
CompareTransRi.hasMany(CompareFieldRi);
export default CompareFieldRi;
