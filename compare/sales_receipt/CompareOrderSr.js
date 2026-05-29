import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompanyInformation from "../../CompanyInformation.js";

const CompareOrderSr = db.define('compare_order_sr',{
    no_setting : {
        type : DataTypes.STRING
    },
    error_status : {
        type : DataTypes.TEXT
    },
    status: {
        type : DataTypes.INTEGER
    },
    db_one_id : {
        type : DataTypes.INTEGER
    },
    db_two_id : {
        type : DataTypes.INTEGER
    },
    db_alias_one : {
        type : DataTypes.STRING
    },
    db_alias_two : {
        type : DataTypes.STRING
    },
    has_bot_one : {
        type : DataTypes.STRING
    },
    has_bot_two : {
        type : DataTypes.STRING
    },
    startDate : {
        type : DataTypes.DATE
    },
    endDate : {
        type : DataTypes.DATE
    },
    userId : {
        type : DataTypes.INTEGER
    } 
},{
    freezeTableName : true
})

CompareOrderSr.belongsTo(CompanyInformation,{onDelete : 'cascade'});
export default CompareOrderSr;