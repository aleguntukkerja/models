import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItemGroup from "./ReceiveItemGroup.js";

const MarkReceiveItem = db.define('mark_receive_item',{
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

MarkReceiveItem.belongsTo(ReceiveItemGroup,{ onDelete : 'cascade'});
ReceiveItemGroup.hasMany(MarkReceiveItem);
export default MarkReceiveItem;