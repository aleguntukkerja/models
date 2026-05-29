import db from "../../config/Database";
import { DataTypes } from "sequelize"
import SalesReturnTo from "./SalesReturnTo";

const SalesReturnItemTo = db.define('sales_return_item_to', {
  itemNo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  itemName: {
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
  detailName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  detailNotes: {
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
  returnDetailStatusType: {
    type: DataTypes.STRING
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
  warehouseName: {
    type: DataTypes.STRING,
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
  groupSeq : {
    type : DataTypes.STRING,
    allowNull: true
  },
  seq : {
    type : DataTypes.STRING,
    allowNull: true
  }
}, {
  freezeTableName: true
})

SalesReturnItemTo.belongsTo(SalesReturnTo, { onDelete: "CASCADE" });
SalesReturnTo.hasMany(SalesReturnItemTo);
export default SalesReturnItemTo;