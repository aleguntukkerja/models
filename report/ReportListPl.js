import { DataTypes } from 'sequelize';
import db from '../../config/Database.js';
import ReportPLGroup from './ReportPlGroup.js';
import AolSession from '../bot/AolSession.js';
import ShortUniqueId from 'short-uuid';

const translator = ShortUniqueId();

const ReportListPL = db.define('report_list_pl', {
    id: {
        type: DataTypes.STRING,
        defaultValue: () => translator.new(),
        primaryKey: true,
    },
    accountNo: {
        type: DataTypes.STRING
    },
    accountName: {
        type: DataTypes.STRING
    },
    amount: {
        type: DataTypes.STRING
    },
    groupType: {
        type: DataTypes.STRING
    },
    accountType: {
        type: DataTypes.STRING
    },
    database: {
        type: DataTypes.STRING
    },
    accountTypeName: {
        type: DataTypes.STRING
    },
    isConsole: {
        type: DataTypes.BOOLEAN
    },
    reportListDbPlId : {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    freezeTableName: true
});

ReportListPL.belongsTo(AolSession, { onDelete: 'cascade' });
ReportListPL.belongsTo(ReportPLGroup, { onDelete: 'cascade' });

export default ReportListPL;
