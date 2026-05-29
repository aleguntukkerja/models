import db from "../../config/Database";
import {DataTypes} from "sequelize"
import PurchaseReturnItem from "./PurchaseReturnItem";

const PurchaseReturnSerialNumber = db.define('purchase_return_serial_number',{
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


PurchaseReturnSerialNumber.belongsTo(PurchaseReturnItem,{onDelete: "CASCADE"});
PurchaseReturnItem.hasMany(PurchaseReturnSerialNumber);
export default PurchaseReturnSerialNumber;