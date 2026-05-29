import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ProjectGroup from "./ProjectGroup.js";

const ScheduleWeekProject = db.define('schedule_week_project',{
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

ScheduleWeekProject.belongsTo(ProjectGroup,{ onDelete : 'cascade'});
ProjectGroup.hasMany(ScheduleWeekProject)
export default ScheduleWeekProject;