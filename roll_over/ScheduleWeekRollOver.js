import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import RollOverGroup from "./RollOverGroup.js";

const ScheduleWeekRollOver = db.define('schedule_week_roll_over', {
    day: {
        type: DataTypes.STRING
    },
    time_type: {
        type: DataTypes.STRING
    },
    num_day: {
        type: DataTypes.INTEGER
    },
    start_time: {
        type: DataTypes.STRING
    },
    end_time: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.BOOLEAN
    }
}, {
    freezeTableName: true
});

ScheduleWeekRollOver.belongsTo(RollOverGroup, { onDelete: 'cascade' });
RollOverGroup.hasMany(ScheduleWeekRollOver)
export default ScheduleWeekRollOver;