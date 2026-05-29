import { DataTypes } from "sequelize";
import db from "../../config/Database";
import RollOverItem from "./RollOverItem";

const RollOverSerialNumber = db.define('roll_over_serial_number', {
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

RollOverSerialNumber.belongsTo(RollOverItem, { onDelete: "CASCADE" });
RollOverItem.hasMany(RollOverSerialNumber);
export default RollOverSerialNumber;