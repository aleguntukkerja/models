import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderOd from "./CompareOrderOd.js";

const CompareTransOd = db.define('compare_trans_od',{
    od_number_one : {
        type : DataTypes.STRING
    },
    od_number_two : {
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

CompareTransOd.belongsTo(CompareOrderOd,{ onDelete : 'cascade'});
export default CompareTransOd;
