import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransOd from "./CompareTransOd.js";

const CompareFieldOd = db.define('compare_field_od',{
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

CompareFieldOd.belongsTo(CompareTransOd,{ onDelete : 'cascade'});
CompareTransOd.hasMany(CompareFieldOd);
export default CompareFieldOd;
