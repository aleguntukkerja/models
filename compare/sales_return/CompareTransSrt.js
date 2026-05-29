import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderSrt from "./CompareOrderSrt.js";

const CompareTransSrt = db.define('compare_trans_srt',{
    srt_number_one : {
        type : DataTypes.STRING
    },
    srt_number_two : {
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

CompareTransSrt.belongsTo(CompareOrderSrt,{ onDelete : 'cascade'});
export default CompareTransSrt;
