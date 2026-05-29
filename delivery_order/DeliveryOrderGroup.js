import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js"
import Users from "../UserModel.js"
import DelayTime from "../DelayTime.js";

const DeliveryOrderGroup = db.define('delivery_order_group', {
    no_setting: {
        type: DataTypes.STRING,
        allowNull: true
    },
    order_type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    modul: {
        type: DataTypes.STRING,
        allowNull: true
    },
    is_convert: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.INTEGER
    },
    startDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    endDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    db_from: {
        type: DataTypes.INTEGER
    },
    db_to: {
        type: DataTypes.INTEGER
    },
    branch: {
        type: DataTypes.STRING,
        allowNull: true
    },
    has_bot_from: {
        type: DataTypes.STRING,
        allowNull: true
    },
    has_bot_to: {
        type: DataTypes.STRING,
        allowNull: true
    },
    is_discount: {
        type: DataTypes.BOOLEAN
    },
    retrieval_date: {
        type: DataTypes.STRING,
        allowNull: true
    },
    progress: {
        type: DataTypes.STRING,
        allowNull: true
    },
    taxable: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
    no_taxable: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
    manualNumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    typeAutoNumber: {
        type: DataTypes.INTEGER
    },
    typeAutoNumberName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    discount_type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    refresh_customer: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
    error_bank: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    error_customer: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    error_status: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    deliveryOrderGroupId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: "delivery_order_group",
            key: "id",
        },
    },
    customer: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
}, {
    freezeTableName: true
});

DeliveryOrderGroup.belongsTo(CompanyInformation,{onDelete : 'CASCADE'})
CompanyInformation.hasMany(DeliveryOrderGroup);
DeliveryOrderGroup.belongsTo(Users,{onDelete: 'CASCADE'});
DeliveryOrderGroup.belongsTo(DelayTime,{onDelete:'SET NULL'});
export default DeliveryOrderGroup;