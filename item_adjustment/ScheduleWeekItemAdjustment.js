import { DataTypes } from "sequelize"
import db from "../../config/Database.js";
import ItemAdjustmentGroup from "./ItemAdjustmentGroup.js"

const ScheduleWeekItemAdjustment = db.define('schedule_week_item_adjustment',{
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

ScheduleWeekItemAdjustment.belongsTo(ItemAdjustmentGroup,{ onDelete : 'cascade'});
ItemAdjustmentGroup.hasMany(ScheduleWeekItemAdjustment)
export default ScheduleWeekItemAdjustment;