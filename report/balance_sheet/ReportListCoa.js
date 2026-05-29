import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import ReportGroup from "./ReportGroup.js";
import AolSession from "../../bot/AolSession.js";
import ShortUniqueId from 'short-uuid';
import MasterListDbCoa from "../MasterListDbCoa.js";

const translator = ShortUniqueId();

const ReportListCoa = db.define('report_list_coa',{
    id: {
        type: DataTypes.STRING,
        defaultValue: () => translator.new(),
        primaryKey: true,
    },
    accountNo : {
        type : DataTypes.STRING
    },
    accountName : {
        type : DataTypes.STRING
    },
    amount : {
        type : DataTypes.STRING
    },
    groupType : {
        type : DataTypes.STRING
    },
    accountType : {
        type : DataTypes.STRING
    },
    accountTypeName : {
        type : DataTypes.STRING
    },
    isConsole : {
        type : DataTypes.BOOLEAN
    },
    db_alias : {
        type : DataTypes.STRING
    },
    rawAmount : {
        type : DataTypes.STRING
    },
},{
    freezeTableName : true
})

ReportListCoa.belongsTo(AolSession,{onDelete : 'cascade'});
ReportListCoa.belongsTo(MasterListDbCoa, { onDelete : 'SET NULL'});
ReportListCoa.belongsTo(ReportGroup,{onDelete : 'cascade'});
export default ReportListCoa;