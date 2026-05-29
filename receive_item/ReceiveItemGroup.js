import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";

const ReceiveItemGroup = db.define(
    "receive_item_group",
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true,
        },
        no_setting: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        order_type: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        modul: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        is_convert: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        status: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        startDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        endDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        db_from: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        db_to: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        branch: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        vendor: {
            type: DataTypes.TEXT("long"),
            allowNull: true,
        },
        taxable: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        no_taxable: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        has_bot_id: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        has_bot_from: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        has_bot_to: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        is_discount: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        discount_type: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        discount_value: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        retrieval_date: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        manual_number: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        po_number: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        progress: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        error_status: {
            type: DataTypes.TEXT("long"),
            allowNull: true,
        },
        success_count: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        failed_count: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        progress_count: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        refresh_vendor: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        companyInformationId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "company_information",
                key: "id",
            },
        },
        receiveItemGroupId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "receive_item_group",
                key: "id",
            },
        },
        delayTimeId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "delay_time",
                key: "id",
            },
            onDelete: "SET NULL",
        },
        receiveItemGroupAutomatic: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        refresh_item: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        error_item: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        typeAutoNumber: {
            type: DataTypes.TEXT("long"),
            allowNull: true,
        },
        typeAutoNumberName: {
            type: DataTypes.TEXT("long"),
            allowNull: true,
        },
    },
    {
        freezeTableName: true,
        timestamps: true,
    },
);

ReceiveItemGroup.belongsTo(CompanyInformation, {
    foreignKey: "companyInformationId",
    onDelete: "CASCADE",
});
CompanyInformation.hasMany(ReceiveItemGroup, { onDelete: "CASCADE" });
ReceiveItemGroup.belongsTo(ReceiveItemGroup, {
    as: "parentGroup",
    foreignKey: "receiveItemGroupId",
    onDelete: "CASCADE",
});
ReceiveItemGroup.belongsTo(DelayTime, {
    foreignKey: "delayTimeId",
    onDelete: "SET NULL",
});

export default ReceiveItemGroup;
