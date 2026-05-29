import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import DeliveryOrderItemTo from "./DeliveryOrderItemTo.js";

const DeliveryOrderSerialNumberTo = db.define('delivery_order_serial_number_to',{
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

DeliveryOrderSerialNumberTo.belongsTo(DeliveryOrderItemTo,{onDelete: 'CASCADE'})
DeliveryOrderItemTo.hasMany(DeliveryOrderSerialNumberTo)
export default DeliveryOrderSerialNumberTo;