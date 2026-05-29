import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import DeliveryOrderGroup from "./DeliveryOrderGroup.js";
 
const SpecialDayDeliveryOrder = db.define('special_day_delivery_order',{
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

SpecialDayDeliveryOrder.belongsTo(DeliveryOrderGroup,{onDelete : 'CASCADE'});
DeliveryOrderGroup.hasMany(SpecialDayDeliveryOrder);
export default SpecialDayDeliveryOrder;