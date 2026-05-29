import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItem from "./ReceiveItems.js";

const ReceiveItemsTo = db.define(
  "receive_items_to",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    noSetting: {
      type: DataTypes.STRING,
    },
    companyId: {
      type: DataTypes.INTEGER,
    },
    errorLine: {
      type: DataTypes.TEXT("long"),
    },
    isStatus: {
      type: DataTypes.INTEGER,
    },
    vendorCode: {
      type: DataTypes.STRING,
    },
    vendorName: {
      type: DataTypes.STRING,
    },
    transactionDate: {
      type: DataTypes.STRING,
    },
    formNumber: {
      type: DataTypes.STRING,
    },
    currencyCode: {
      type: DataTypes.STRING,
    },
    symbol: {
      type: DataTypes.STRING,
    },
    botName: {
      type: DataTypes.STRING,
    },
    kursRtl: {
      type: DataTypes.STRING,
    },
    vendorBankAccount: {
      type: DataTypes.STRING,
    },
    paymentTerm: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
    },
    branch: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
    },
    taxStatus: {
      type: DataTypes.BOOLEAN,
    },
    inclusiveTax: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    inclusiveTaxValue: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    taxNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    discountPercent: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    discountFixed: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    shipmentDate: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    shipment: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    dppAmount: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    charField1: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField2: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField3: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField4: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField5: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField6: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField7: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField8: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField9: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    charField10: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    totalAmount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    receiveNo: {
      type: DataTypes.STRING,
    },
    transactionCode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    fob: {
      type: DataTypes.TEXT,
    },
    transDateFormat: {
      type: DataTypes.DATE,
    },
    receiveItemId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "receive_items",
        key: "id",
      },
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

ReceiveItemsTo.belongsTo(ReceiveItem, { foreignKey: 'receiveItemId', onDelete: 'cascade' });
ReceiveItem.hasMany(ReceiveItemsTo);

export default ReceiveItemsTo;
