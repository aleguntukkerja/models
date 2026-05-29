import { DataTypes } from 'sequelize';
import db from '../../config/Database.js';
import CompanyInformation from '../CompanyInformation.js';
import ShortUniqueId from 'short-uuid';

const translator = ShortUniqueId();

const ReportPLGroup = db.define('report_pl_group', {
    id: {
        type: DataTypes.STRING,
        defaultValue: () => translator.new(),
        primaryKey: true,
    },
    no_setting: {
        type: DataTypes.STRING
    },
    order_type: {
        type: DataTypes.STRING
    },
    listAolSessionId: {
        type: DataTypes.STRING
    },
    totalProfit: {
        type: DataTypes.TEXT('long')
    },
    totalLoss: {
        type: DataTypes.TEXT('long')
    },
    profileName: {
        type: DataTypes.STRING
    },
    fromDate: {
        type: DataTypes.STRING
    },
    toDate: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    error_status: {
        type: DataTypes.TEXT('long')
    },
    masterCoaId: {
        type: DataTypes.INTEGER
    },
    useProfile: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    freezeTableName: true
});

ReportPLGroup.belongsTo(CompanyInformation);

export default ReportPLGroup;
