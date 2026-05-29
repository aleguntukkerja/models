import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseDownPaymentGroup from "./PurchaseDownPaymentGroup.js";

const DiscountPurchaseDownPayment = db.define('discount_purchase_down_payment',{
    type : {
        type : DataTypes.STRING
    },
    currency : {
        type : DataTypes.STRING
    },
    discount_type : {
        type : DataTypes.STRING
    },
    value : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

DiscountPurchaseDownPayment.belongsTo(PurchaseDownPaymentGroup,{ onDelete : 'cascade'});
export default DiscountPurchaseDownPayment;