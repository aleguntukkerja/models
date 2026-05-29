import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import PurchaseRequisitionGroup from "./PurchaseRequisitionGroup.js";

const DiscountPurchaseRequisition = db.define('discount_purchase_requisition',{
    type: {
        type: DataTypes.STRING
      },
      currency: {
        type: DataTypes.STRING
      },
      discount_type: {
        type: DataTypes.STRING
      },
      value: {
        type: DataTypes.INTEGER
      },
},{
    freezeTableName: true
})

DiscountPurchaseRequisition.belongsTo(PurchaseRequisitionGroup,{onDelete: 'CASCADE'});
PurchaseRequisitionGroup.hasOne(DiscountPurchaseRequisition);
export default DiscountPurchaseRequisition;