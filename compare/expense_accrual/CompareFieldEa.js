import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransEa from "./CompareTransEa.js";

const CompareFieldEa = db.define('compare_field_ea',{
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

CompareFieldEa.belongsTo(CompareTransEa,{ onDelete : 'cascade'});
CompareTransEa.hasMany(CompareFieldEa);
export default CompareFieldEa;
