import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import StandardOfCostGroup from "./StandardOfCostGroup.js";

const ScheduleWeekStandardOfCostl = db.define('schedule_week_standard_of_cost',{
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

ScheduleWeekStandardOfCostl.belongsTo(StandardOfCostGroup,{ onDelete : 'cascade'});
export default ScheduleWeekStandardOfCostl;