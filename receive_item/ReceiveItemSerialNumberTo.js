import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import ReceiveItemsItemTo from "./ReceiveItemsItemTo.js";

const ReceiveItemSerialNumberTo = db.define('delivery_order_serial_number_to',{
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
      receiveItemsItemToId: {
        type : DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: ReceiveItemsItemTo,
          key: "id",
        },
      }
},{
    freezeTableName: true
})

ReceiveItemSerialNumberTo.belongsTo(ReceiveItemsItemTo,{onDelete: 'CASCADE'})
ReceiveItemsItemTo.hasMany(ReceiveItemSerialNumberTo)
export default ReceiveItemSerialNumberTo;