import db from "../../../config/Database.js"
import { DataTypes } from "sequelize"
import CompanyInformation from "../../CompanyInformation.js"

const ReportCashFlowGroup = db.define('report_cash_flow_group',{
  no_setting: {
    type: DataTypes.STRING
  },
  order_type: {
    type: DataTypes.STRING
  },
  listAolSessionId: {
    type: DataTypes.STRING
  },
  fromDate: {
    type: DataTypes.STRING
  },
  toDate: {
    type: DataTypes.STRING
  },
  fromDateView : {
    type: DataTypes.STRING
  },
  toDateView : {
    type : DataTypes.STRING
  },
  status: {
    type: DataTypes.INTEGER
  },
  error_status: {
    type: DataTypes.TEXT('long')
  },
},{
  freezeTableName: true
})

ReportCashFlowGroup.belongsTo(CompanyInformation,{onDelete:'cascade'});
export default ReportCashFlowGroup;