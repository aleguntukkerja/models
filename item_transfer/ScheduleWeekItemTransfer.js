import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ItemTransferGroup from "./ItemTransferGroup.js";

const ScheduleWeekItemTransfer = db.define('schedule_week_item_transfer',{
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

ScheduleWeekItemTransfer.belongsTo(ItemTransferGroup,{ onDelete : 'CASCADE'});
ItemTransferGroup.hasMany(ScheduleWeekItemTransfer)
export default ScheduleWeekItemTransfer;