import db from "../../config/Database.js";
import { DataTypes , Sequelize } from "sequelize";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";
import SalesReceiptGroupAutomatic from "./SalesReceiptGroupAutomatic.js";

const Receipt_Group = db.define('receipt_group',{
    no_setting : {
        type : DataTypes.STRING
    },
    order_type : {
        type : DataTypes.STRING
    },
    is_convert: {
        type : DataTypes.STRING
    },
    db_from : {
        type : DataTypes.INTEGER
    },
    db_to : {
        type : DataTypes.INTEGER
    },
    has_bot_from : {
        type : DataTypes.STRING
    },
    has_bot_to : {
        type : DataTypes.STRING
    },
    startDate : {
        type : DataTypes.STRING
    },
    endDate : {
        type : DataTypes.STRING
    },
    modul : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.INTEGER
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    orderGroupId : {
        type : DataTypes.INTEGER
    },
    error_status: {
        type: DataTypes.TEXT('long')
    },
    success_count : {
        type : DataTypes.INTEGER
    },
    failed_count : {
        type : DataTypes.INTEGER
    },
    progress_count : {
        type : DataTypes.INTEGER
    },
    delayTimeId : {
        type : DataTypes.INTEGER
    },
    autoNumberId : {
        type : DataTypes.STRING
    },
    autoNumberName : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

Receipt_Group.belongsTo(CompanyInformation);
Receipt_Group.belongsTo(SalesReceiptGroupAutomatic, { onDelete : 'cascade'});
SalesReceiptGroupAutomatic.hasMany(Receipt_Group);
Receipt_Group.belongsTo(DelayTime);
export default Receipt_Group;