import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import OtherPaymentOrder from "./OtherPaymentOrder.js";

const ScheduleWeekOther = db.define('schedule_week_other',{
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

ScheduleWeekOther.belongsTo(OtherPaymentOrder,{ onDelete : 'cascade'});
OtherPaymentOrder.hasMany(ScheduleWeekOther)
export default ScheduleWeekOther;