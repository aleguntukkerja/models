import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPi from "./CompareTransPi.js";

const CompareFieldPi = db.define('compare_field_pi',{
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

CompareFieldPi.belongsTo(CompareTransPi,{ onDelete : 'cascade'});
CompareTransPi.hasMany(CompareFieldPi);
export default CompareFieldPi;
