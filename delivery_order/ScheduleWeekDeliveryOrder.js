import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import DeliveryOrderGroup from "./DeliveryOrderGroup.js";

const ScheduleWeekDeliveryOrder = db.define('schedule_week_delivery_order',{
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

ScheduleWeekDeliveryOrder.belongsTo(DeliveryOrderGroup,{ onDelete : 'CASCADE'});
DeliveryOrderGroup.hasMany(ScheduleWeekDeliveryOrder)
export default ScheduleWeekDeliveryOrder;