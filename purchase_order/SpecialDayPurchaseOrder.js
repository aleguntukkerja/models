import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrderGroup from "./PurchaseOrderGroup.js"
 
const SpecialDayPurchaseOrder = db.define('special_day_purchase_order',{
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

SpecialDayPurchaseOrder.belongsTo(PurchaseOrderGroup,{onDelete : 'cascade'});
PurchaseOrderGroup.hasMany(SpecialDayPurchaseOrder);
export default SpecialDayPurchaseOrder;