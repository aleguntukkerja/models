import { DataTypes } from "sequelize";
import db from "../../config/Database";
import RollOver from "./RollOver";

const RollOverTo = db.define('roll_over_to', {
  number: {
    type: DataTypes.STRING
  },
  jobOrderNumber: {
    type: DataTypes.STRING
  },
  rollOverType: {
    type: DataTypes.ENUM(['ACCOUNT', 'ITEM'])
  }, 
  transDate: {
    type: DataTypes.STRING
  },
  branchId: {
    type: DataTypes.STRING
  },
  branchName: { 
    type: DataTypes.STRING
  },
  transDateFormat: {
    type: DataTypes.DATE
  },
  status: {
    type: DataTypes.INTEGER
  },
  error_status: {
    type: DataTypes.TEXT('long')
  },
  botName: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT('long')
  },
  currencyCode: {
    type: DataTypes.STRING
  },
}, {
  freezeTableName: true
})

RollOverTo.belongsTo(RollOver, { onDelete: 'CASCADE' })
RollOver.hasMany(RollOverTo);
export default RollOverTo;