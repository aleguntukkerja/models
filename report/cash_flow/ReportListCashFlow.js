import db from "../../../config/Database.js"
import { DataTypes } from "sequelize";
import ReportDbListCashFlow from "./ReportDbListCashFlow.js";
import ReportCashFlowGroup from "./ReportCashFlowGroup.js";

const ReportListCashFlow = db.define('report_list_cash_flow',{
    accountNo: {
        type: DataTypes.STRING
    },
    accountName: {
        type: DataTypes.STRING
    },
    accountType: {
        type: DataTypes.STRING
    },
    amount: {
        type: DataTypes.STRING
    },
    database : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
})
ReportListCashFlow.belongsTo(ReportCashFlowGroup,{onDelete : 'cascade'});
ReportListCashFlow.belongsTo(ReportDbListCashFlow,{onDelete: 'cascade'});
ReportDbListCashFlow.hasMany(ReportListCashFlow)
export default ReportListCashFlow;