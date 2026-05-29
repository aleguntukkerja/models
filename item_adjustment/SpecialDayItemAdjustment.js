import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ItemAdjustmentGroup from "./ItemAdjustmentGroup.js"
 
const SpecialDayItemAdjustment = db.define('special_day_item_adjustment',{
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

SpecialDayItemAdjustment.belongsTo(ItemAdjustmentGroup,{onDelete : 'cascade'});
ItemAdjustmentGroup.hasMany(SpecialDayItemAdjustment);
export default SpecialDayItemAdjustment;