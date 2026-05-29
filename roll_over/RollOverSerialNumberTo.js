import { DataTypes } from "sequelize";
import db from "../../config/Database";
import RollOverItemTo from "./RollOverItemTo";

const RollOverSerialNumberTo = db.define('roll_over_serial_number_to', {
    aolId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    expiredDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    quantity: {
        type: DataTypes.STRING,
        allowNull: true
    },
    serialNumberNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, { 
    freezeTableName: true
})

RollOverSerialNumberTo.belongsTo(RollOverItemTo, { onDelete: "CASCADE" });
RollOverItemTo.hasMany(RollOverSerialNumberTo);
export default RollOverSerialNumberTo;