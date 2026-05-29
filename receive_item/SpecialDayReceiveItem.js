import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItemGroup from "./ReceiveItemGroup.js";
 
const SpecialDayReceiveItem = db.define('special_day_receive_item',{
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

SpecialDayReceiveItem.belongsTo(ReceiveItemGroup,{onDelete : 'CASCADE'});
ReceiveItemGroup.hasMany(SpecialDayReceiveItem);
export default SpecialDayReceiveItem;