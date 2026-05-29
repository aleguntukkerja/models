import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ReceiveItemGroup from "./ReceiveItemGroup.js";
const DiscountReceiveItem = db.define(
    "discount_receive_item",
    {
        type: {
            type: DataTypes.STRING,
        },
        currency: {
            type: DataTypes.STRING,
        },
        discount_type: {
            type: DataTypes.STRING,
        },
        value: {
            type: DataTypes.INTEGER,
        },
    },
    {
        freezeTableName: true,
    },
);

DiscountReceiveItem.belongsTo(ReceiveItemGroup, { onDelete: "CASCADE" });
ReceiveItemGroup.hasMany(DiscountReceiveItem);
export default DiscountReceiveItem;
