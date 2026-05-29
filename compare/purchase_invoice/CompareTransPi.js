import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderPi from "./CompareOrderPi.js";

const CompareTransPi = db.define('compare_trans_pi',{
    pi_number_one : {
        type : DataTypes.STRING
    },
    pi_number_two : {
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

CompareTransPi.belongsTo(CompareOrderPi,{ onDelete : 'cascade'});
export default CompareTransPi;
