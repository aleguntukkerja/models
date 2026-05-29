import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransSi from "./CompareTransSi.js";


const CompareFieldSi = db.define('compare_field_si',{
    valueA : {
        type : DataTypes.STRING
    },
    field : {
        type : DataTypes.STRING,
    },
    name : {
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
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.BOOLEAN
    },
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

CompareFieldSi.belongsTo(CompareTransSi,{ onDelete : 'cascade'});
CompareTransSi.hasMany(CompareFieldSi);
export default CompareFieldSi;