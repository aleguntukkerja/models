import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesQuotationGroup from "./SalesQuotationGroup.js";

const ScheduleWeekSalesQuotation = db.define('schedule_week_sales_quotation',{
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

ScheduleWeekSalesQuotation.belongsTo(SalesQuotationGroup,{ onDelete : 'cascade'});
export default ScheduleWeekSalesQuotation;