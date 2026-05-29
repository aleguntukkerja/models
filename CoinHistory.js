import { DataTypes } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";
import HistoryPayment from "./HistoryPayment.js"

const CoinHistory = db.define(
  "coin_history",
  {
    type: {
      type: DataTypes.STRING,
    },
    number: {
      type: DataTypes.STRING,
    },
    amount: {
      type: DataTypes.INTEGER,
    },
    payment_method: {
      type: DataTypes.STRING,
    },
    admin_id: {
      type: DataTypes.INTEGER,
    },
    user_id: {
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
    company_information_id: {
      type: DataTypes.INTEGER,
    },
    notes: {
      type: DataTypes.TEXT,
    },
    module: {
      type: DataTypes.STRING,
    },
    historyPaymentId : {
      type : DataTypes.INTEGER
    }
  },
  {
    freezeTableName: true,
  }
);
CompanyInformation.hasMany(CoinHistory,{foreignKey : 'company_information_id'})
CoinHistory.belongsTo(CompanyInformation,{foreignKey : 'company_information_id'});
CoinHistory.belongsTo(HistoryPayment);
export default CoinHistory;
