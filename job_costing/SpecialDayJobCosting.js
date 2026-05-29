import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import JobCostingGroup from "./JobCostingGroup.js";
 
const SpecialDayJobCosting = db.define('special_day_job_costing',{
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

SpecialDayJobCosting.belongsTo(JobCostingGroup,{onDelete : 'CASCADE'});
JobCostingGroup.hasMany(SpecialDayJobCosting);
export default SpecialDayJobCosting;