import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrderGroup from "./PurchaseOrderGroup.js"
const ScheduleWeekPurchaseOrder = db.define('schedule_week_purchase_order',{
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

ScheduleWeekPurchaseOrder.belongsTo(PurchaseOrderGroup,{ onDelete : 'cascade'});
PurchaseOrderGroup.hasMany(ScheduleWeekPurchaseOrder)
export default ScheduleWeekPurchaseOrder;