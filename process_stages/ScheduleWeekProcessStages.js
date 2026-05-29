import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ProcessStagesGroup from "./ProcessStagesGroup.js";

const ScheduleWeekProcessStages = db.define('schedule_week_process_stages',{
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

ScheduleWeekProcessStages.belongsTo(ProcessStagesGroup,{ onDelete : 'cascade'});
export default ScheduleWeekProcessStages;