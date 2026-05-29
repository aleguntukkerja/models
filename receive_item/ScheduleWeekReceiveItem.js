import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItemGroup from "./ReceiveItemGroup.js";

const ScheduleWeekReceiveItem = db.define('schedule_week_receive_item',{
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

ScheduleWeekReceiveItem.belongsTo(ReceiveItemGroup,{ onDelete : 'CASCADE'});
ReceiveItemGroup.hasMany(ScheduleWeekReceiveItem)
export default ScheduleWeekReceiveItem;