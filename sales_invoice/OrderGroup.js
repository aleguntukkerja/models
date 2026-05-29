import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesInvoices from "./SalesInvoices.js";
import CompanyInformation from "../CompanyInformation.js";
const { dataType } = Sequelize;
import DelayTime from "../DelayTime.js";
import GroupAutomatic from "./GroupAutomatic.js";
import markInvoice from "./markInvoice.js";
import discountInvoice from "./discountInvoice.js";
// status 0 pending , 1 pending , 2 on progress , 3 failed , 4 fartial failed , 5 successfully

const Order_Group  = db.define('order_group',{
    no_setting : {
        type : DataTypes.STRING
    },
    order_type : {
        type : DataTypes.STRING
    },
    modul: {
        type : DataTypes.STRING
    },
    is_convert: {
        type : DataTypes.STRING
    },
    status: {
        type : DataTypes.INTEGER
    },
    startDate : {
        type : DataTypes.STRING
    },
    endDate : {
        type : DataTypes.STRING
    },
    db_from :{
        type : DataTypes.INTEGER
    },
    db_to :{
        type : DataTypes.INTEGER
    },
    branch : {
        type : DataTypes.STRING
    },
    customer : {
        type : DataTypes.STRING
    },
    taxable : {
        type : DataTypes.BOOLEAN
    },
    no_taxable : {
        type : DataTypes.BOOLEAN
    },
    has_bot_id : {
        type : DataTypes.STRING
    },
    is_discount : {
        type : DataTypes.BOOLEAN
    },
    discount_type : {
        type : DataTypes.STRING
    },
    discount_value : {
        type : DataTypes.STRING
    },
    retrieval_date : {
        type : DataTypes.STRING
    },
    progress : {
        type : DataTypes.STRING
    },
    manualNumber : {
        type : DataTypes.STRING
    },
    typeAutoNumber : {
        type : DataTypes.STRING
    },
    typeAutoNumberName : {
        type : DataTypes.STRING
    },
    so_number : {
        type : DataTypes.BOOLEAN
    },
    do_number : {
        type : DataTypes.BOOLEAN
    },
    sq_number : {
        type : DataTypes.BOOLEAN
    },
    dp_number : {
        type : DataTypes.BOOLEAN
    },
    include_receipt : {
        type : DataTypes.BOOLEAN
    },
    auto_create_sr : {
        type : DataTypes.BOOLEAN
    },
    error_status : {
        type : DataTypes.TEXT('long')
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
    error_item : {
        type : DataTypes.TEXT('long')
    },
    delayTimeId : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});


Order_Group.belongsTo(CompanyInformation);
SalesInvoices.belongsTo(Order_Group);
Order_Group.belongsTo(GroupAutomatic);
Order_Group.hasMany(SalesInvoices,{ foreignKey: 'orderGroupId' });
GroupAutomatic.hasMany(Order_Group);
Order_Group.hasMany(markInvoice)
Order_Group.hasMany(discountInvoice)
Order_Group.belongsTo(DelayTime)
export default Order_Group;