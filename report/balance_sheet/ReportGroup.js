import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompanyInformation from "../../CompanyInformation.js";
import ShortUniqueId from 'short-uuid';
import ProfileCoa from "../ProfileCoa.js"
import MasterCoa from "../MasterCoa.js"
const translator = ShortUniqueId();

const ReportGroup = db.define('report_group',{
    id: {
        type: DataTypes.STRING,
        defaultValue: () => translator.new(),
        primaryKey: true,
    },
    no_setting : {
        type : DataTypes.STRING
    },
    order_type : {
        type : DataTypes.STRING
    },
    listAolSessionId : {
        type : DataTypes.STRING
    },
    listDbCoaId : {
        type : DataTypes.STRING
    },
    totalActiva : {
        type : DataTypes.TEXT('long')
    },
    totalPasiva : {
        type : DataTypes.TEXT('long')
    },
    asOfDate : {
        type : DataTypes.STRING
    },
    asOfDateView : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.INTEGER
    },
    error_status : {
        type : DataTypes.TEXT('long')
    },
    masterCoaId : {
        type: DataTypes.INTEGER
    },
    useProfile : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName: true
})
 
ReportGroup.belongsTo(CompanyInformation);
ReportGroup.belongsTo(ProfileCoa, { onDelete: 'SET NULL' });
ReportGroup.belongsTo(MasterCoa, { onDelete: 'SET NULL' });
export default ReportGroup;