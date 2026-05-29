import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import PurchaseRequisition from "./PurchaseRequisition.js";


const PurchaseRequisitionItem = db.define('purchase_requisition_item', {
  itemNo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  itemName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  requiredDate: {
    type: DataTypes.STRING,
    allowNull: true
  },
  unitPrice: {
    type: DataTypes.STRING,
    allowNull: true
  },
  departmentName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  detailNotes: {
    type: DataTypes.STRING,
    allowNull: true
  },
  detailName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  aolId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  itemCashDiscount: {
    type: DataTypes.STRING,
    allowNull: true
  },
  itemDiscPercent: {
    type: DataTypes.STRING,
    allowNull: true
  },
  itemUnitName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  projectNo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  quantity: {
    type: DataTypes.STRING,
    allowNull: true
  },
  useTax1: {
    type: DataTypes.BOOLEAN,
    allowNull: true
  },
  useTax2: {
    type: DataTypes.BOOLEAN,
    allowNull: true
  },
  useTax3: {
    type: DataTypes.BOOLEAN,
    allowNull: true
  },
  dataClassification1Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification2Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification3Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification4Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification5Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification6Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification7Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification8Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification9Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dataClassification10Name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  error_line: {
    type: DataTypes.STRING,
    allowNull: true  
  }
}, {
  freezeTableName: true
})

PurchaseRequisitionItem.belongsTo(PurchaseRequisition, { onDelete: 'CASCADE' });
PurchaseRequisition.hasMany(PurchaseRequisitionItem);
export default PurchaseRequisitionItem;