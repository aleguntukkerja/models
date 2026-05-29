import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import JobCostingGroup from "./JobCostingGroup.js";

const JobCosting = db.define('job_costing', {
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
  companyId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  errorLine: {
    type: DataTypes.TEXT('long'),
    allowNull: true,
  },
  isStatus: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  transactionDate: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  transDateFormat: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  jobAccountNo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  jobCostingNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  symbol: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  botName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  manualClosed: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  differenceAccountNo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  customerNo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  customerName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  branch: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  currencyCode: {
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
  jobCostingGroupId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'job_costing_group',
      key: 'id',
    },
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
}, {
  freezeTableName: true,
  timestamps: true,
});

JobCosting.belongsTo(JobCostingGroup, { onDelete: "CASCADE" });
JobCostingGroup.hasMany(JobCosting);

export default JobCosting;