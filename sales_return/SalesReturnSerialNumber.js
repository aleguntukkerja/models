import db from "../../config/Database";
import {DataTypes} from "sequelize"
import SalesReturnItem from "./SalesReturnItem";

const SalesReturnSerialNumber = db.define('sales_return_serial_number',{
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


SalesReturnSerialNumber.belongsTo(SalesReturnItem,{onDelete: "CASCADE"});
SalesReturnItem.hasMany(SalesReturnSerialNumber);
export default SalesReturnSerialNumber;