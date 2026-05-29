import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrderGroup from "./PurchaseOrderGroup.js";
const DiscountPurchaseOrder = db.define('discount_purchase_order',{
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

DiscountPurchaseOrder.belongsTo(PurchaseOrderGroup, { onDelete: "cascade" });
PurchaseOrderGroup.hasMany(DiscountPurchaseOrder);
export default DiscountPurchaseOrder;