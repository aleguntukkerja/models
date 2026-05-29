import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesDownPaymentGroup from "./SalesDownPaymentGroup.js";

const ScheduleWeekDownpayment = db.define('schedule_week_down_payment',{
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

ScheduleWeekDownpayment.belongsTo(SalesDownPaymentGroup,{ onDelete : 'cascade'});
export default ScheduleWeekDownpayment;