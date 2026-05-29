import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import FinishedGoodSlipItem from "./FinishedGoodSlipItem.js";


const FinishedGoodSlipSerialNumber = db.define('finished_good_slip_serial_number',{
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

FinishedGoodSlipSerialNumber.belongsTo(FinishedGoodSlipItem,{onDelete: 'CASCADE'});
FinishedGoodSlipItem.hasMany(FinishedGoodSlipSerialNumber);
export default FinishedGoodSlipSerialNumber;