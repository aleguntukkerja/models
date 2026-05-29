import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import JobCosting from "./JobCosting.js";

const JobCostingItem = db.define('job_costing_item', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },
  itemCode: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  itemName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  unit: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  unitPrice: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  itemDiscountPercent: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  itemDiscountFixed: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  priceTotal: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  department: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  project: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  useTax: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  dataClassification1: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification2: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification3: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification4: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification5: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification6: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification7: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification8: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification9: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataClassification10: {
    type: DataTypes.TEXT,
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
  jobCostingId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'job_costing',
      key: 'id',
    },
  },
  warehouseName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  error_line: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  freezeTableName: true,
  timestamps: true
});

JobCostingItem.belongsTo(JobCosting, { foreignKey: "jobCostingId", onDelete: "cascade" });
JobCosting.hasMany(JobCostingItem);

export default JobCostingItem;
