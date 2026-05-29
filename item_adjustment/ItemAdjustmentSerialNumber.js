import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import ItemAdjustmentDetail from "./ItemAdjustmentDetail.js";

const ItemAdjustmentSerialNumber = db.define('item_adjustment_serial_number',{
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

ItemAdjustmentSerialNumber.belongsTo(ItemAdjustmentDetail,{onDelete: 'CASCADE'});
ItemAdjustmentDetail.hasMany(ItemAdjustmentSerialNumber);
export default ItemAdjustmentSerialNumber;