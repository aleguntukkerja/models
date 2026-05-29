import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import RollOverGroup from "./RollOverGroup.js";
 
const SpecialDayRollOver = db.define('special_day_roll_over',{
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

SpecialDayRollOver.belongsTo(RollOverGroup,{onDelete : 'cascade'});
RollOverGroup.hasMany(SpecialDayRollOver);
export default SpecialDayRollOver;