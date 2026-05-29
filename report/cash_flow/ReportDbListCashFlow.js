import db from "../../../config/Database";
import {  DataTypes } from "sequelize";
import ReportCashFlowGroup from "./ReportCashFlowGroup.js";
import AolSession from "../../bot/AolSession.js";
const ReportDbListCashFlow = db.define('report_db_list_cash_flow',{
  name: {
    type: DataTypes.STRING
  },
},{
  freezeTableName: true
})
ReportDbListCashFlow.belongsTo(AolSession,{onDelete : 'cascade'});
ReportDbListCashFlow.belongsTo(ReportCashFlowGroup,{onDelete : 'cascade'});
ReportCashFlowGroup.hasMany(ReportDbListCashFlow);
export default ReportDbListCashFlow;