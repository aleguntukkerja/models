import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPp from "./CompareTransPp.js";

const CompareFieldPp = db.define('compare_field_pp',{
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

CompareFieldPp.belongsTo(CompareTransPp,{ onDelete : 'cascade'});
CompareTransPp.hasMany(CompareFieldPp);
export default CompareFieldPp;
