import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesOrderGroup from "./SalesOrderGroup.js";

const ScheduleWeekSalesOrder = db.define('schedule_week_sales_order',{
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

ScheduleWeekSalesOrder.belongsTo(SalesOrderGroup,{ onDelete : 'cascade'});
SalesOrderGroup.hasMany(ScheduleWeekSalesOrder)
export default ScheduleWeekSalesOrder;