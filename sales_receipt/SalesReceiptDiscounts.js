import { DataTypes } from "sequelize";
import db from "../../config/Database.js";

const SalesReceiptDiscounts = db.define('sales_receipt_discounts',{
    aolId  : {
        type : DataTypes.INTEGER
    },
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    amount : {
        type : DataTypes.STRING
    },
    departmentName : {
        type : DataTypes.STRING
    },
    projectNo : {
        type : DataTypes.STRING
    },
    discountNotes : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});


export default SalesReceiptDiscounts;