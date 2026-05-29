import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchasePaymentGroup from "./PurchasePaymentGroup";
 
const SpecialDayPurchasePayment = db.define('special_day_purchase_payment',{
    name_day : {
        type : DataTypes.STRING
    },
    date_day : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SpecialDayPurchasePayment.belongsTo(PurchasePaymentGroup,{onDelete : 'cascade'});
export default SpecialDayPurchasePayment;