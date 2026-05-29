import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchaseRequisitionGroup from "./PurchaseRequisitionGroup.js"
 
const SpecialDayPurchaseRequisition = db.define('special_day_purchase_requisition',{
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

SpecialDayPurchaseRequisition.belongsTo(PurchaseRequisitionGroup,{onDelete : 'cascade'});
PurchaseRequisitionGroup.hasMany(SpecialDayPurchaseRequisition);
export default SpecialDayPurchaseRequisition;