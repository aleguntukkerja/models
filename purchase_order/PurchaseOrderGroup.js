import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";

/**
 * NOTE: Statuses Info
 * 0 = pending,
 * 1 = on progress,
 * 2 = failed,
 * 3 = partial failed,
 * 4 = successfully
 */

const PurchaseOrderGroup = db.define('purchase_order_group', {
    no_setting: {
        type: DataTypes.STRING
    },
    order_type: {
        type: DataTypes.STRING
    },
    modul: {
        type: DataTypes.STRING
    },
    is_convert: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    startDate: {
        type: DataTypes.STRING
    },
    endDate: {
        type: DataTypes.STRING
    },
    db_from: {
        type: DataTypes.INTEGER
    },
    db_to: {
        type: DataTypes.INTEGER
    },
    branch: {
        type: DataTypes.TEXT
    },
    vendor: {
        type: DataTypes.TEXT
    },
    taxable: {
        type: DataTypes.BOOLEAN
    },
    no_taxable: {
        type: DataTypes.BOOLEAN
    },
    has_bot_id: {
        type: DataTypes.STRING
    },
    has_bot_from: {
        type: DataTypes.STRING
    },
    has_bot_to: {
        type: DataTypes.STRING
    },
    is_discount: {
        type: DataTypes.BOOLEAN
    },
    discount_type: {
        type: DataTypes.STRING
    },
    discount_value: {
        type: DataTypes.STRING
    },
    retrieval_date: {
        type: DataTypes.STRING
    },
    manual_number: {
        type: DataTypes.STRING
    },
    po_number: {
        type: DataTypes.BOOLEAN
    },
    ri_number: {
        type: DataTypes.BOOLEAN
    },
    ir_number: {
        type: DataTypes.BOOLEAN
    },
    progress: {
        type: DataTypes.STRING
    },
    error_status: {
        type: DataTypes.INTEGER
    },
    success_count: {
        type: DataTypes.INTEGER
    },
    failed_count: {
        type: DataTypes.INTEGER
    },
    progress_count: {
        type: DataTypes.INTEGER
    },
    refresh_vendor: {
        type: DataTypes.BOOLEAN
    },
    userId: {
        type: DataTypes.INTEGER
    },
    refresh_item: {
        type: DataTypes.BOOLEAN
    },
    error_item: {
        type: DataTypes.TEXT('long')
    },
    typeAutoNumber: {
        type: DataTypes.TEXT('long')
    },
    typeAutoNumberName: {
        type: DataTypes.TEXT('long')
    },
    purchaseOrderGroupAutomatic: {
        type: DataTypes.INTEGER
    },
    delayTimeId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'delay_time',
            id: 'id'
        },
        onDelete: 'SET NULL'
    }
}, {
    freezeTableName: true,
    timestamps: true
});

PurchaseOrderGroup.belongsTo(CompanyInformation, { foreignKey: 'companyInformationId' });
CompanyInformation.hasMany(PurchaseOrderGroup);
PurchaseOrderGroup.belongsTo(PurchaseOrderGroup, { as: 'parentGroup', foreignKey: 'purchaseOrderGroupId', onDelete: "cascade" });
PurchaseOrderGroup.belongsTo(DelayTime, { foreignKey: 'delayTimeId', onDelete: 'SET NULL' });

export default PurchaseOrderGroup;
