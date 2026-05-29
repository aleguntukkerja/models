import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderJv from "./CompareOrderJv.js";

const CompareTransJv = db.define('compare_trans_jv',{
    numberA : {
        type : DataTypes.STRING
    },
    numberB : {
        type : DataTypes.STRING
    },
    branchNameA : {
        type : DataTypes.STRING
    },
    branchNameB : {
        type : DataTypes.STRING
    },
    idA : {
        type : DataTypes.BIGINT
    },
    idB : {
        type : DataTypes.BIGINT
    },
    errorA : {
        type : DataTypes.TEXT
    },
    errorB : {
        type : DataTypes.TEXT
    },
    status : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName: true
});

CompareTransJv.belongsTo(CompareOrderJv, { onDelete : 'cascade'});
export default CompareTransJv;