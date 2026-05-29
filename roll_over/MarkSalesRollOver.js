import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import RollOverGroup from "./RollOverGroup.js";

const MarkSalesOrder = db.define('mark_roll_over',{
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

MarkSalesOrder.belongsTo(RollOverGroup);
export default MarkSalesOrder;