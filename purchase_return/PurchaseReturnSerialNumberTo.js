import db from "../../config/Database";
import {DataTypes} from "sequelize"
import PurchaseReturnItemTo from "./PurchaseReturnItemTo";

const PurchaseReturnSerialNumberTo = db.define('purchase_return_serial_number_to',{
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


PurchaseReturnSerialNumberTo.belongsTo(PurchaseReturnItemTo,{onDelete: "CASCADE"});
PurchaseReturnItemTo.hasMany(PurchaseReturnSerialNumberTo);
export default PurchaseReturnSerialNumberTo;