import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import SalesDownPaymentGroup from "./SalesDownPaymentGroup.js";

const DiscountDownPayment = db.define('discount_down_payment',{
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

DiscountDownPayment.belongsTo(SalesDownPaymentGroup,{ onDelete : 'cascade'});
export default DiscountDownPayment;