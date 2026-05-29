import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import RollOverGroup from "./RollOverGroup.js";

const DiscountRollOver = db.define('discount_roll_over',{
    type : {
        type : DataTypes.STRING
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

DiscountRollOver.belongsTo(RollOverGroup);
RollOverGroup.hasMany(DiscountRollOver)
export default DiscountRollOver;