import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderSi from "./CompareOrderSi.js";

const CompareTransSi = db.define('compare_trans_si',{
    si_number_one : {
        type : DataTypes.STRING
    },
    si_number_two : {
        type : DataTypes.STRING
    },
    invoiceIdA : {
        type : DataTypes.BIGINT
    },
    invoiceIdB : {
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
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

CompareTransSi.belongsTo(CompareOrderSi,{ onDelete : 'cascade'});
export default CompareTransSi;