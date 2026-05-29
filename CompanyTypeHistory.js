import { DataTypes } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const CompanyTypeHistory = db.define(
  "company_type_history",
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

CompanyTypeHistory.belongsTo(CompanyInformation);

export default CompanyTypeHistory;
