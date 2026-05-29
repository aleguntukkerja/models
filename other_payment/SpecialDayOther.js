import {  DataTypes } from "sequelize";
import db from "../../config/Database.js";
import OtherPaymentOrder from "./OtherPaymentOrder.js"
 
const SpecialDayOther = db.define('special_day_other',{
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

SpecialDayOther.belongsTo(OtherPaymentOrder,{onDelete : 'cascade'});
OtherPaymentOrder.hasMany(SpecialDayOther);
export default SpecialDayOther; 