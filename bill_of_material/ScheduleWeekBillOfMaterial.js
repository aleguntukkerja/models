import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import BillOfMaterialGroup from "./BillOfMaterialGroup.js";

const ScheduleWeekBillOfMaterial = db.define('schedule_week_bill_of_material',{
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

ScheduleWeekBillOfMaterial.belongsTo(BillOfMaterialGroup,{ onDelete : 'cascade'});
export default ScheduleWeekBillOfMaterial;