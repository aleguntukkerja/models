import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import FinishedGoodSlipGroup from "./FinishedGoodSlipGroup.js";

const ScheduleWeekFinishedGoodSlip = db.define('schedule_week_finished_good_slip',{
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

ScheduleWeekFinishedGoodSlip.belongsTo(FinishedGoodSlipGroup,{ onDelete : 'cascade'});
export default ScheduleWeekFinishedGoodSlip;