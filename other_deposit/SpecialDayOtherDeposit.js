import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import OtherDepositOrder from "./OtherDepositOrder.js";
 
const SpecialDayOtherDeposit = db.define('special_day_other_deposit',{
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

SpecialDayOtherDeposit.belongsTo(OtherDepositOrder,{onDelete : 'cascade'});
OtherDepositOrder.hasMany(SpecialDayOtherDeposit)
export default SpecialDayOtherDeposit; 