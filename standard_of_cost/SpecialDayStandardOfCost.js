import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import StandardOfCostGroup from "./StandardOfCostGroup.js";

const SpecialDayStandardOfCost = db.define('special_day_standard_of_cost',{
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

SpecialDayStandardOfCost.belongsTo(StandardOfCostGroup);
export default SpecialDayStandardOfCost;