import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderDo from "./CompareOrderDo.js";

const CompareTransDo = db.define('compare_trans_do',{
    do_number_one : {
        type : DataTypes.STRING
    },
    do_number_two : {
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

CompareTransDo.belongsTo(CompareOrderDo,{ onDelete : 'cascade'});
export default CompareTransDo;
