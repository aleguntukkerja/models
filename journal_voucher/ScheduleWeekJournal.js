import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import JournalGroup from "./JournalGroup.js";

const ScheduleWeekJournal = db.define('schedule_week_journal',{
    day : {
        type : DataTypes.STRING
    },
    time_type : {
        type : DataTypes.STRING
    },
    num_day : {
        type : DataTypes.INTEGER
    },
    start_time : {
        type : DataTypes.STRING
    },
    end_time : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

ScheduleWeekJournal.belongsTo(JournalGroup,{ onDelete : 'cascade'});
JournalGroup.hasMany(ScheduleWeekJournal)
export default ScheduleWeekJournal;