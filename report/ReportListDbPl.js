import { DataTypes } from 'sequelize';
import db from '../../config/Database.js';
import ReportPlGroup from './ReportPlGroup.js';
import AolSession from '../bot/AolSession.js';
const ReportListDbPl = db.define('report_list_db_pl', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    db_alias: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    percentage: {
        type: DataTypes.FLOAT,
        allowNull: true,
    },  
}, {
    freezeTableName: true,
});

ReportListDbPl.belongsTo(ReportPlGroup, {onDelete: 'CASCADE', onUpdate: 'CASCADE'});
ReportPlGroup.hasMany(ReportListDbPl);
ReportListDbPl.belongsTo(AolSession, {onDelete: 'CASCADE', onUpdate: 'CASCADE'});
AolSession.hasMany(ReportListDbPl);
export default ReportListDbPl;

