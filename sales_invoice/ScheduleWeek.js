import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import GroupAutomatic from "./GroupAutomatic.js";

const ScheduleWeek = db.define('schedule_week',{
    day : {
        type : DataTypes.STRING
    },
    numDay : {
        type : DataTypes.INTEGER
    },
    timeType : {
        type : DataTypes.STRING
    },
    startTime : {
        type : DataTypes.STRING
    },
    endTime : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

ScheduleWeek.belongsTo(GroupAutomatic);
export default ScheduleWeek;