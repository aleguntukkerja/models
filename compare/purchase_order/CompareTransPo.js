import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareOrderPo from "./CompareOrderPo.js";

const CompareTransPo = db.define('compare_trans_po',{
    po_number_one : {
        type : DataTypes.STRING
    },
    po_number_two : {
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

CompareTransPo.belongsTo(CompareOrderPo,{ onDelete : 'cascade'});
export default CompareTransPo;
