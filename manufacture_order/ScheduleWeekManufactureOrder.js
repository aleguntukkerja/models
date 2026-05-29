import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ManufactureOrderGroup from "./ManufactureOrderGroup.js";

const ScheduleWeekManufactureOrder = db.define('schedule_week_manufacture_order',{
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

ScheduleWeekManufactureOrder.belongsTo(ManufactureOrderGroup,{ onDelete : 'cascade'});
export default ScheduleWeekManufactureOrder;