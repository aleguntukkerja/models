import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ItemTransferGroup from "./ItemTransferGroup.js";
 
const SpecialDayItemTransfer = db.define('special_day_item_transfer',{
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

SpecialDayItemTransfer.belongsTo(ItemTransferGroup,{onDelete : 'CASCADE'});
ItemTransferGroup.hasMany(SpecialDayItemTransfer);
export default SpecialDayItemTransfer;