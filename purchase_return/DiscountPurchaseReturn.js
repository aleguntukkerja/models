import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseReturnGroup from "./PurchaseReturnGroup.js";

const DiscountPurchaseReturn = db.define('discount_purchase_return',{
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

DiscountPurchaseReturn.belongsTo(PurchaseReturnGroup);
PurchaseReturnGroup.hasMany(DiscountPurchaseReturn)
export default DiscountPurchaseReturn; 