import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderPp from "./CompareOrderPp.js";

const CompareTransPp = db.define('compare_trans_pp',{
    pp_number_one : {
        type : DataTypes.STRING
    },
    pp_number_two : {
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

CompareTransPp.belongsTo(CompareOrderPp,{ onDelete : 'cascade'});
export default CompareTransPp;
