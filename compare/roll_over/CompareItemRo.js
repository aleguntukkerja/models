import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransRo from "./CompareTransRo.js";

const CompareItemRo = db.define('compare_item_ro',{
    itemNameA : {
        type : DataTypes.STRING
    },
    itemNoA : {
        type : DataTypes.STRING
    },
    itemTypeA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    itemNameB : {
        type : DataTypes.STRING
    },
    itemNoB : {
        type : DataTypes.STRING
    },
    itemTypeB : {
        type : DataTypes.STRING
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    aolIdA : {
        type : DataTypes.INTEGER
    },
    aolIdB : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
})

CompareItemRo.belongsTo(CompareTransRo,{ onDelete : 'cascade'});
CompareTransRo.hasMany(CompareItemRo);
export default CompareItemRo;
