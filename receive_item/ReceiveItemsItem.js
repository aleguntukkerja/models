import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItem from "./ReceiveItems.js";

const ReceiveItemsItem = db.define(
  "receive_items_item",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    itemCode: {
      type: DataTypes.STRING,
    },
    itemName: {
      type: DataTypes.STRING,
    },
    quantity: {
      type: DataTypes.INTEGER,
    },
    unit: {
      type: DataTypes.STRING,
    },
    unitPrice: {
      type: DataTypes.STRING,
    },
    itemDiscountPercent: {
      type: DataTypes.STRING,
    },
    itemDiscountFixed: {
      type: DataTypes.STRING,
    },
    priceTotal: {
      type: DataTypes.STRING,
    },
    orderNo: {
      type: DataTypes.STRING,
    },
    requestNo: {
      type: DataTypes.TEXT,
    },
    description: {
      type: DataTypes.TEXT,
    },
    reverseInvoiceNo: {
      type: DataTypes.STRING,
    },
    warehouse: {
      type: DataTypes.TEXT,
    },
    department: {
      type: DataTypes.STRING,
    },
    project: {
      type: DataTypes.STRING,
    },
    useTax: {
      type: DataTypes.BOOLEAN,
    },
    useTax2: {
      type: DataTypes.BOOLEAN,
    },
    useTax3: {
      type: DataTypes.BOOLEAN,
    },
    dataClassification1: {
      type: DataTypes.TEXT,
    },
    dataClassification2: {
      type: DataTypes.TEXT,
    },
    dataClassification3: {
      type: DataTypes.TEXT,
    },
    dataClassification4: {
      type: DataTypes.TEXT,
    },
    dataClassification5: {
      type: DataTypes.TEXT,
    },
    dataClassification6: {
      type: DataTypes.TEXT,
    },
    dataClassification7: {
      type: DataTypes.TEXT,
    },
    dataClassification8: {
      type: DataTypes.TEXT,
    },
    dataClassification9: {
      type: DataTypes.TEXT,
    },
    dataClassification10: {
      type: DataTypes.TEXT,
    },
    dateField1: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    dateField2: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    numericField1: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField2: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField3: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField4: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField5: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField6: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField7: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField8: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField9: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    numericField10: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    receiveItemId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: ReceiveItem,
        key: "id",
      },
    },
    error_line : {
      type : DataTypes.STRING,
      allowNull: true
    },
  },
  {
    freezeTableName: true,
    timestamps: true, // automatically adds createdAt and updatedAt
  }
);

ReceiveItemsItem.belongsTo(ReceiveItem, {
  foreignKey: "receiveItemId",
  onDelete: "CASCADE",
});
ReceiveItem.hasMany(ReceiveItemsItem);
export default ReceiveItemsItem;
