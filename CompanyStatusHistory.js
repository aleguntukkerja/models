import { DataTypes, Sequelize } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const CompanyStatusHistory = db.define(
  "company_status_history",
  {
    from: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    to: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    updated_by: {
      type: DataTypes.INTEGER,
    }, 
  },
  {
    freezeTableName: true,
  }
);

CompanyStatusHistory.belongsTo(CompanyInformation);

export default CompanyStatusHistory;
