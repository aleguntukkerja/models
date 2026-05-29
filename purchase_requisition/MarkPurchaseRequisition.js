import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import PurchaseRequisitionGroup from "./PurchaseRequisitionGroup.js";


const MarkPurchaseRequisition = db.define('mark_purchase_requisition',{
    type: {
        type: DataTypes.INTEGER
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

MarkPurchaseRequisition.belongsTo(PurchaseRequisitionGroup, { onDelete: 'CASCADE'});
PurchaseRequisitionGroup.hasOne(MarkPurchaseRequisition);
export default MarkPurchaseRequisition;