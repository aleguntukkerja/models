import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchasePaymentGroup from "./PurchasePaymentGroup";

const ScheduleWeekPurchasePayment = db.define('schedule_week_purchase_payment',{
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

ScheduleWeekPurchasePayment.belongsTo(PurchasePaymentGroup,{ onDelete : 'cascade'});
export default ScheduleWeekPurchasePayment;