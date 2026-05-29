import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import GroupAutomatic from "./GroupAutomatic.js";

const SpecialDay = db.define('special_day',{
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

SpecialDay.belongsTo(GroupAutomatic);
export default SpecialDay;