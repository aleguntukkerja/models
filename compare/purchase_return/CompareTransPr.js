import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderPr from "./CompareOrderPr.js";

const CompareTransPr = db.define('compare_trans_pr',{
    pr_number_one : {
        type : DataTypes.STRING
    },
    pr_number_two : {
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

CompareTransPr.belongsTo(CompareOrderPr,{ onDelete : 'cascade'});
export default CompareTransPr;
