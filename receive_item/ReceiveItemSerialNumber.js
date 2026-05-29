import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItemsItem from "./ReceiveItemsItem.js";

const ReceiveItemSerialNumber = db.define(
  "receive_item_serial_number",
  {
    aolId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    expiredDate: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    quantity: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    serialNumberNo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    receiveItemsItemId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: ReceiveItemsItem,
        key: "id",
      },
    },
  },
  {
    freezeTableName: true,
  }
);

ReceiveItemSerialNumber.belongsTo(ReceiveItemsItem, { onDelete: "CASCADE" });
ReceiveItemsItem.hasMany(ReceiveItemSerialNumber);
export default ReceiveItemSerialNumber;
