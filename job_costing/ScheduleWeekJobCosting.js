import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import JobCostingGroup from "./JobCostingGroup.js";

const ScheduleWeekJobCosting = db.define('schedule_week_job_costing',{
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

ScheduleWeekJobCosting.belongsTo(JobCostingGroup,{ onDelete : 'CASCADE'});
JobCostingGroup.hasMany(ScheduleWeekJobCosting)
export default ScheduleWeekJobCosting;