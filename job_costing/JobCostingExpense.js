import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import JobCosting from "./JobCosting.js";

const JobCostingExpense = db.define('job_costing_expense', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },
  expenseAccountCode: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  expenseAccountName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  expenseAmount: {
    type: DataTypes.FLOAT,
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
  orderNo: {
    type: DataTypes.STRING,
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
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  expenseNotes: {
    type: DataTypes.TEXT('long'),
    allowNull: true,
  },
  jobCostingId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'job_costing',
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

JobCostingExpense.belongsTo(JobCosting, { foreignKey: "jobCostingId", onDelete: "cascade" });
JobCosting.hasMany(JobCostingExpense);

export default JobCostingExpense;
