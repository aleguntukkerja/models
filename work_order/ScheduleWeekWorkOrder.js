import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import WorkOrderGroup from "./WorkOrderGroup.js";

const ScheduleWeekWorkOrder = db.define('schedule_week_work_order',{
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

ScheduleWeekWorkOrder.belongsTo(WorkOrderGroup,{ onDelete : 'cascade'});
export default ScheduleWeekWorkOrder;