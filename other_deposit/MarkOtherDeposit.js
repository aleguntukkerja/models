import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import OtherDepositOrder from "./OtherDepositOrder.js";

const MarkOtherDeposit = db.define('mark_other_deposit',{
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

MarkOtherDeposit.belongsTo(OtherDepositOrder,{ onDelete : 'cascade'});
OtherDepositOrder.hasMany(MarkOtherDeposit)
export default MarkOtherDeposit;