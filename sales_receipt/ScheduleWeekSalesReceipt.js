import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesReceiptGroupAutomatic from "./SalesReceiptGroupAutomatic.js";

const ScheduleWeekSalesReceipt = db.define('schedule_week_sales_receipt',{
    day : {
        type : DataTypes.STRING
    },
    num_day : {
        type : DataTypes.INTEGER
    },
    time_type : {
        type : DataTypes.STRING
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

ScheduleWeekSalesReceipt.belongsTo(SalesReceiptGroupAutomatic, { onDelete : 'cascade'});
export default ScheduleWeekSalesReceipt;