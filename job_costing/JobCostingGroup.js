import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import DelayTime from "../DelayTime.js";
import CompanyInformation from "../CompanyInformation.js";

const JobCostingGroup = db.define(
  "job_costing_group",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    noSetting: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    orderType: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    modul: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isConvert: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    startDate: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    endDate: {
      type: DataTypes.STRING,
      allowNull: true,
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
    customer: {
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
    refreshCustomer: {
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
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    companyInformationId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "company_information",
        key: "id",
      },
    },
    jobCostingGroupId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "job_costing_group",
        key: "id",
      },
    },
    delayTimeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "delay_time",
        key: "id",
      },
      onDelete: "SET NULL",
    },
    jobCostingGroupAutomatic: {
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
      allowNull: true,
    },
    typeAutoNumberName: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

JobCostingGroup.belongsTo(CompanyInformation, {
  foreignKey: "companyInformationId",
});
CompanyInformation.hasMany(JobCostingGroup);
JobCostingGroup.belongsTo(JobCostingGroup, {
  as: "parentGroup",
  foreignKey: "jobCostingGroupId",
});
JobCostingGroup.belongsTo(DelayTime, {
  foreignKey: "delayTimeId",
  onDelete: "SET NULL",
});

export default JobCostingGroup;
