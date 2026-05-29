import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderRo from "./CompareOrderRo.js";

const CompareTransRo = db.define('compare_trans_ro',{
    ro_number_one : {
        type : DataTypes.STRING
    },
    ro_number_two : {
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

CompareTransRo.belongsTo(CompareOrderRo,{ onDelete : 'cascade'});
export default CompareTransRo;
