import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderJc from "./CompareOrderJc.js";

const CompareTransJc = db.define('compare_trans_jc',{
    jc_number_one : {
        type : DataTypes.STRING
    },
    jc_number_two : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.STRING
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    aolIdA : {
        type : DataTypes.INTEGER
    },
    aolIdB : {
        type : DataTypes.INTEGER
    },
    errorA: {
        type : DataTypes.TEXT('long')
    },
    errorB: {
        type : DataTypes.TEXT('long')
    }
},{
    freezeTableName : true
});

CompareTransJc.belongsTo(CompareOrderJc,{ onDelete : 'cascade'});
export default CompareTransJc;
