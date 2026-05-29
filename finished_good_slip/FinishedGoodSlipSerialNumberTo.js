import db from "../../config/Database.js";
import { DataTypes } from "sequelize";
import FinishedGoodSlipItemTo from "./FinishedGoodSlipItemTo.js";

const FinishedGoodSlipSerialNumberTo = db.define('finished_good_slip_serial_number_to',{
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

FinishedGoodSlipSerialNumberTo.belongsTo(FinishedGoodSlipItemTo,{onDelete: 'CASCADE'})
FinishedGoodSlipItemTo.hasMany(FinishedGoodSlipSerialNumberTo)
export default FinishedGoodSlipSerialNumberTo;