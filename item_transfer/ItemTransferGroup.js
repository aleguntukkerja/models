import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";

const ItemTransferGroup = db.define(
  "item_transfer_group",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    noSetting: {
      type: DataTypes.STRING,
    },
    orderType: {
      type: DataTypes.STRING,
    },
    modul: {
      type: DataTypes.STRING,
    },
    isConvert: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    startDate: {
      type: DataTypes.STRING,
    },
    endDate: {
      type: DataTypes.STRING,
    },
    dbFrom: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    dbTo: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    branch: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    vendor: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    taxable: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    noTaxable: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    hasBotId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    hasBotTo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    hasBotFrom: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isDiscount: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    discountType: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    discountValue: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    retrievalDate: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    manualNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    progress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    errorStatus: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    successCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    failedCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    progressCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    refreshVendor: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    companyInformationId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: CompanyInformation,
        key: "id",
      },
    },
    itemTransferGroupId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "item_transfer_group",
        key: "id",
      },
    },
    delayTimeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: DelayTime,
        key: "id",
      },
      onDelete: "SET NULL",
    },
    itemTransferGroupAutomatic: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    refreshItem: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    errorItem: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    typeAutoNumber: {
      type: DataTypes.TEXT("long"),
    },
    typeAutoNumberName: {
      type: DataTypes.TEXT("long"),
    },
  },
  {
    freezeTableName : true,
    timestamps: true,
  }
);

ItemTransferGroup.belongsTo(CompanyInformation, {
  foreignKey: "companyInformationId"
});
CompanyInformation.hasMany(ItemTransferGroup);
ItemTransferGroup.belongsTo(ItemTransferGroup, {
  as: "parentGroup",
  foreignKey: "itemTransferGroupId"
});
ItemTransferGroup.belongsTo(DelayTime, {
  foreignKey: "delayTimeId",
  onDelete: "SET NULL"
});

export default ItemTransferGroup;
