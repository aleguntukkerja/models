import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchasePaymentDetail from "./PurchasePaymentDetail.js";

const PurchasePaymentDiscount = db.define('purchase_payment_discount',{
    discount_account : {
        type : DataTypes.STRING
    },
    discount_account_name : {
        type : DataTypes.STRING
    },
    discount_value : {
        type : DataTypes.STRING
    },
    discount_department : {
        type : DataTypes.STRING
    },
    discount_project_no : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});


export default PurchasePaymentDiscount;