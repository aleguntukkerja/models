import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchaseInvoiceGroup from "./PurchaseInvoiceGroup.js";
const ScheduleWeekPurchaseInvoice = db.define('schedule_week_purchase_invoice',{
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

ScheduleWeekPurchaseInvoice.belongsTo(PurchaseInvoiceGroup);
export default ScheduleWeekPurchaseInvoice;