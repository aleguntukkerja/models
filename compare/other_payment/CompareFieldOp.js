import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransOp from "./CompareTransOp.js";

const CompareFieldOp = db.define('compare_field_op',{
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

CompareFieldOp.belongsTo(CompareTransOp,{ onDelete : 'cascade'});
CompareTransOp.hasMany(CompareFieldOp);
export default CompareFieldOp;
