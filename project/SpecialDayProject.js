import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ProjectGroup from "./ProjectGroup.js";
 
const SpecialDayProject = db.define('special_day_project',{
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

SpecialDayProject.belongsTo(ProjectGroup,{onDelete : 'cascade'});
ProjectGroup.hasMany(SpecialDayProject);
export default SpecialDayProject;