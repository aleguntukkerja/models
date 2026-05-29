import db from "../../config/Database";
import { DataTypes } from "sequelize";
import ItemAdjustmentDetailTo from "./ItemAdjustmentDetailTo";

const ItemAdjustmentSerialNumberTo = db.define('item_adjustment_serial_number_to',{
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
    freezeTableName : true
})

ItemAdjustmentSerialNumberTo.belongsTo(ItemAdjustmentDetailTo,{onDelete: 'CASCADE'});
export default ItemAdjustmentSerialNumberTo;