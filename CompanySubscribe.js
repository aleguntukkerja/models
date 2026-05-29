import { DataTypes } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const CompanySubscribe = db.define(
  "company_subscribes",
  {
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    balance_coin: {
      type: DataTypes.INTEGER,
    },
    prev_expired_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    expired_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    admin_id: {
      type: DataTypes.INTEGER,
    },
    company_information_id: {
      type: DataTypes.INTEGER,
    },
    notes: {
      type: DataTypes.TEXT,
    },
  },
  {
    freezeTableName: true,
  }
);
CompanyInformation.hasOne(CompanySubscribe, {
  foreignKey: "company_information_id",
});
export default CompanySubscribe;
