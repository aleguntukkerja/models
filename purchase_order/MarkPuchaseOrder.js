import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrderGroup from "./PurchaseOrderGroup.js";

const MarkPurchaseOrder = db.define('mark_purchase_order',{
    type : {
        type : DataTypes.INTEGER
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

MarkPurchaseOrder.belongsTo(PurchaseOrderGroup,{ onDelete : 'cascade'});
PurchaseOrderGroup.hasMany(MarkPurchaseOrder);
export default MarkPurchaseOrder;