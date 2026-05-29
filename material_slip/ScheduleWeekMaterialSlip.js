import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import MaterialSlipGroup from "./MaterialSlipGroup.js";

const ScheduleWeekMaterialSlip = db.define('schedule_week_material_slip',{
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

ScheduleWeekMaterialSlip.belongsTo(MaterialSlipGroup,{ onDelete : 'cascade'});
export default ScheduleWeekMaterialSlip;