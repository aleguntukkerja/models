import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchaseRequisitionGroup from "./PurchaseRequisitionGroup.js"
const ScheduleWeekPurchaseRequisition = db.define('schedule_week_purchase_requisition',{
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

ScheduleWeekPurchaseRequisition.belongsTo(PurchaseRequisitionGroup,{ onDelete : 'cascade'});
PurchaseRequisitionGroup.hasMany(ScheduleWeekPurchaseRequisition)
export default ScheduleWeekPurchaseRequisition;