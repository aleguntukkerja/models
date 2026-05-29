import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransDo from "./CompareTransDo.js";

const CompareFieldDo = db.define('compare_field_do',{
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

CompareFieldDo.belongsTo(CompareTransDo,{ onDelete : 'cascade'});
CompareTransDo.hasMany(CompareFieldDo);
export default CompareFieldDo;
