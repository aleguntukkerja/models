import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import DeliveryOrderGroup from "./DeliveryOrderGroup.js";

const DiscountDeliveryOrder = db.define('discount_delivery_order', {
    type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    currency: {
        type: DataTypes.STRING,
        allowNull: true
    },
    discount_type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    value: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
}, {
    freezeTableName: true
})

DiscountDeliveryOrder.belongsTo(DeliveryOrderGroup)
export default DiscountDeliveryOrder;