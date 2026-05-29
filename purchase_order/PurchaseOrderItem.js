import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrders from "./PurchaseOrders.js";

const PurchaseOrderItem = db.define('purchase_order_items', {
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
    },
    itemCode: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    quantity: {
        type: DataTypes.STRING
    },
    unit: {
        type: DataTypes.STRING
    },
    unitPrice: {
        type: DataTypes.FLOAT
    },
    itemDiscountPercent: {
        type: DataTypes.STRING
    },
    itemDiscountFixed: {
        type: DataTypes.STRING
    },
    priceTotal: {
        type: DataTypes.STRING
    },
    orderNo: {
        type: DataTypes.STRING
    },
    requestNo: {
        type: DataTypes.TEXT
    },
    description: {
        type: DataTypes.TEXT
    },
    warehouse: {
        type: DataTypes.TEXT
    },
    department: {
        type: DataTypes.STRING
    },
    project: {
        type: DataTypes.STRING
    },
    useTax: {
        type: DataTypes.BOOLEAN
    },
    useTax2: {
        type: DataTypes.BOOLEAN
    },
    useTax3: {
        type: DataTypes.BOOLEAN
    },
    warehouseName : {
        type: DataTypes.STRING
    },
    purchaseRequisitionId: {
        type: DataTypes.INTEGER
    },
    purchaseRequisitionDetailId: {
        type: DataTypes.INTEGER
    },
    dataClassification1: {
        type: DataTypes.TEXT
    },
    dataClassification2: {
        type: DataTypes.TEXT
    },
    dataClassification3: {
        type: DataTypes.TEXT
    },
    dataClassification4: {
        type: DataTypes.TEXT
    },
    dataClassification5: {
        type: DataTypes.TEXT
    },
    dataClassification6: {
        type: DataTypes.TEXT
    },
    dataClassification7: {
        type: DataTypes.TEXT
    },
    dataClassification8: {
        type: DataTypes.TEXT
    },
    dataClassification9: {
        type: DataTypes.TEXT
    },
    dataClassification10: {
        type: DataTypes.TEXT
    },
    dateField1: {
        allowNull: true,
        type: DataTypes.STRING
    },
    dateField2: {
        allowNull: true,
        type: DataTypes.STRING
    },
    charField1: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField2: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField3: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField4: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField5: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField6: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField7: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField8: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField9: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField10: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField11: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField12: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField13: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField14: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    charField15: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField1: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField2: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField3: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField4: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField5: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField6: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField7: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField8: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField9: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    numericField10: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    createdAt: {
        allowNull: false,
        type: DataTypes.DATE
    },
    updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
    },
    purchaseOrderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: PurchaseOrders,
            key: 'id'
        }
    },
    error_line : {
        type : DataTypes.STRING,
        allowNull: true
    },
}, {
    freezeTableName: true,
    timestamps: true
});

PurchaseOrderItem.belongsTo(PurchaseOrders, { foreignKey: 'purchaseOrderId', onDelete: 'CASCADE' });
PurchaseOrders.hasMany(PurchaseOrderItem);
export default PurchaseOrderItem;
