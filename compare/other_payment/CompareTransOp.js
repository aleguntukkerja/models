import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderOp from "./CompareOrderOp.js";

const CompareTransOp = db.define('compare_trans_op',{
    op_number_one : {
        type : DataTypes.STRING
    },
    op_number_two : {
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

CompareTransOp.belongsTo(CompareOrderOp,{ onDelete : 'cascade'});
export default CompareTransOp;
