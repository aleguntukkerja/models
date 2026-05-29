import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import DeliveryOrderItem from "./DeliveryOrderItem.js";


const DeliveryOrderSerialNumber = db.define('delivery_order_serial_number',{
    aolId : {
        type : DataTypes.INTEGER,
        allowNull: true
      },
      expiredDate : {
        type : DataTypes.STRING,
        allowNull: true
      },
      quantity : {
        type : DataTypes.STRING,
        allowNull: true
      },
      serialNumberNo : {
        type : DataTypes.STRING,
        allowNull: true
      },
},{
    freezeTableName: true
})

DeliveryOrderSerialNumber.belongsTo(DeliveryOrderItem,{onDelete: 'CASCADE'});
DeliveryOrderItem.hasMany(DeliveryOrderSerialNumber);
export default DeliveryOrderSerialNumber;