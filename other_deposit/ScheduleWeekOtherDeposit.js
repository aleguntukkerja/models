import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import OtherDepositOrder from "./OtherDepositOrder.js";

const ScheduleWeekOtherDeposit = db.define('schedule_week_other_deposit',{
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

ScheduleWeekOtherDeposit.belongsTo(OtherDepositOrder,{ onDelete : 'cascade'});
OtherDepositOrder.hasMany(ScheduleWeekOtherDeposit)
export default ScheduleWeekOtherDeposit;