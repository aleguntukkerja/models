import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchaseOrderGroup from "./PurchaseOrderGroup.js";

const PurchaseOrders = db.define('purchase_orders', {
    no_setting: {
        type: DataTypes.STRING
    },
    company_id: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.STRING
    },
    is_status: {
        type: DataTypes.INTEGER
    },
    vendor_code: {
        type: DataTypes.STRING
    },
    vendor_name: {
        type: DataTypes.STRING
    },
    transaction_date: {
        type: DataTypes.STRING
    },
    form_number: {
        type: DataTypes.STRING
    },
    currency_code: {
        type: DataTypes.STRING
    },
    symbol: {
        type: DataTypes.STRING
    },
    bot_name: {
        type: DataTypes.STRING
    },
    kurs_rtl: {
        type: DataTypes.STRING
    },
    vendor_bank_account: {
        type: DataTypes.STRING
    },
    payment_term: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    address: {
        type: DataTypes.TEXT
    },
    branch: {
        allowNull: true,
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.TEXT
    },
    tax_status: {
        type: DataTypes.TEXT
    },
    inclusive_tax: {
        allowNull: true,
        type: DataTypes.SMALLINT
    },
    inclusive_tax_value: {
        allowNull: true,
        type: DataTypes.STRING
    },
    tax_number: {
        allowNull: true,
        type: DataTypes.STRING
    },
    discount_percent: {
        allowNull: true,
        type: DataTypes.STRING
    },
    discount_fixed: {
        allowNull: true,
        type: DataTypes.STRING
    },
    shipment_date: {
        allowNull: true,
        type: DataTypes.STRING
    },
    shipment: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    dpp_amount: {
        allowNull: true,
        type: DataTypes.STRING
    },
    custom_char_1: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_2: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_3: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_4: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_5: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_6: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_7: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_8: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_9: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_char_10: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_1: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_2: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_3: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_4: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_5: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_6: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_7: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_8: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_9: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_num_10: {
        allowNull: true,
        type: DataTypes.TEXT
    },
    custom_date_1: {
        allowNull: true,
        type: DataTypes.STRING
    },
    custom_date_2: {
        allowNull: true,
        type: DataTypes.STRING
    },
    total_amount: {
        allowNull: true,
        type: DataTypes.FLOAT
    },
    total_down_payment: {
        type: DataTypes.STRING
    },
    transaction_code: {
        type: DataTypes.STRING,
        allowNull: true
    },
    fob: {
        type: DataTypes.TEXT
    },
    transDateFormat: {
        type: DataTypes.DATE
    },
    fillPriceByVendorPrice : {
        type: DataTypes.STRING
    },
    purchaseOrderGroupId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: PurchaseOrderGroup,
            key: 'id'
        }
    }
}, {
    freezeTableName: true,
    timestamps: true
});

PurchaseOrders.belongsTo(PurchaseOrderGroup, { foreignKey: 'purchaseOrderGroupId', onDelete: 'cascade' });
// PurchaseInvoices.hasOne(PurchaseInvoicesTo);
// PurchaseInvoiceItems.belongsTo(PurchaseInvoices);
// PurchaseInvoiceExpense.belongsTo(PurchaseInvoices);
// PurchaseInvoiceDownPayment.belongsTo(PurchaseInvoices);

export default PurchaseOrders;
