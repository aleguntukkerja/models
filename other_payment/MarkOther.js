import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import OtherPaymentOrder from "./OtherPaymentOrder.js";

const MarkOther = db.define('mark_other',{
    type : {
        type : DataTypes.INTEGER
    },
    currency : {
        type : DataTypes.STRING
    },
    discount_type : {
        type : DataTypes.STRING
    },
    value : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
}); 

MarkOther.belongsTo(OtherPaymentOrder,{ onDelete : 'cascade'});
OtherPaymentOrder.hasMany(MarkOther)
export default MarkOther;