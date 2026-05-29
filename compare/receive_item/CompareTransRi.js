import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderRi from "./CompareOrderRi.js";

const CompareTransRi = db.define('compare_trans_ri',{
    ri_number_one : {
        type : DataTypes.STRING
    },
    ri_number_two : {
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

CompareTransRi.belongsTo(CompareOrderRi,{ onDelete : 'cascade'});
export default CompareTransRi;
