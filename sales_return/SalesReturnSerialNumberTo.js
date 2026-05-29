import db from "../../config/Database";
import {DataTypes} from "sequelize"
import SalesReturnItemTo from "./SalesReturnItemTo";

const SalesReturnSerialNumberTo = db.define('sales_return_serial_number_to',{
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


SalesReturnSerialNumberTo.belongsTo(SalesReturnItemTo,{onDelete: "CASCADE"});
// SalesReturnItemTo.hasOne(SalesReturnSerialNumberTo);
export default SalesReturnSerialNumberTo;