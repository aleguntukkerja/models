import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ProcessStagesGroup from "./ProcessStagesGroup.js";

const SpecialDayProcessStages = db.define('special_day_process_stages',{
    name_day : {
        type : DataTypes.STRING
    },
    date_day : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SpecialDayProcessStages.belongsTo(ProcessStagesGroup);
export default SpecialDayProcessStages;