import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import PurchaseDownPaymentGroup from "./PurchaseDownPaymentGroup";

const PurchaseDownPayment = db.define('purchase_down_payment', {
    error_line: {
        type: DataTypes.TEXT
    },
    aol_id: {
        type: DataTypes.INTEGER
    },
    branch_no: {
        type: DataTypes.STRING
    },
    branch_name: {
        type: DataTypes.STRING
    },
    vendor_no: {
        type: DataTypes.STRING
    },
    vendor_name: {
        type: DataTypes.STRING
    },
    currency_code: {
        type: DataTypes.STRING
    },
    number: {
        type: DataTypes.STRING
    },
    trans_date: {
        type: DataTypes.STRING
    },
    trans_date_format: {
        type: DataTypes.DATE
    },
    dp_amount: {
        type: DataTypes.STRING
    },
    rate: {
        type: DataTypes.STRING
    },
    fiscal_rate: {
        type: DataTypes.STRING
    },
    po_number: {
        type: DataTypes.STRING
    },
    dpp_amount: {
        type: DataTypes.FLOAT
    },
    taxable: {
        type: DataTypes.BOOLEAN
    },
    inclusive_tax: {
        type: DataTypes.BOOLEAN
    },
    inclusive_tax_value: {
        type: DataTypes.STRING
    },
    tax1_name: {
        type: DataTypes.STRING
    },
    dp_tax3_name: {
        type: DataTypes.STRING
    },
    document_code: {
        type: DataTypes.STRING
    },
    retail_id_card: {
        type: DataTypes.STRING
    },
    retail_wp_name: {
        type: DataTypes.STRING
    },
    tax_type: {
        type: DataTypes.STRING
    },
    tax_date: {
        type: DataTypes.STRING
    },
    tax_number: {
        type: DataTypes.STRING
    },
    payment_term: {
        type: DataTypes.STRING
    },
    to_address: {
        type: DataTypes.TEXT('long')
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    sub_total: {
        type: DataTypes.STRING
    },
    tax_amount: {
        type: DataTypes.STRING
    },
    total_amount: {
        type: DataTypes.STRING
    },
    type_autonumber: {
        type: DataTypes.INTEGER
    },
    type_autonumber_name: {
        type: DataTypes.STRING
    },
    char_field_1: {
        type: DataTypes.STRING
    },
    char_field_2: {
        type: DataTypes.STRING
    },
    char_field_3: {
        type: DataTypes.STRING
    },
    char_field_4: {
        type: DataTypes.STRING
    },
    char_field_5: {
        type: DataTypes.STRING
    },
    char_field_6: {
        type: DataTypes.STRING
    },
    char_field_7: {
        type: DataTypes.STRING
    },
    char_field_8: {
        type: DataTypes.STRING
    },
    char_field_9: {
        type: DataTypes.STRING
    },
    char_field_10: {
        type: DataTypes.STRING
    },
    numeric_field_1: {
        type: DataTypes.STRING
    },
    numeric_field_2: {
        type: DataTypes.STRING
    },
    numeric_field_3: {
        type: DataTypes.STRING
    },
    numeric_field_4: {
        type: DataTypes.STRING
    },
    numeric_field_5: {
        type: DataTypes.STRING
    },
    numeric_field_6: {
        type: DataTypes.STRING
    },
    numeric_field_7: {
        type: DataTypes.STRING
    },
    numeric_field_8: {
        type: DataTypes.STRING
    },
    numeric_field_9: {
        type: DataTypes.STRING
    },
    numeric_field_10: {
        type: DataTypes.STRING
    },
    date_field_1: {
        type: DataTypes.STRING
    },
    date_field_2: {
        type: DataTypes.STRING
    },
    bot_name: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    documentTransaction : {
        type: DataTypes.STRING
    },
    notesIdTax : {
        type: DataTypes.STRING
    },
    bill_number: {
        type: DataTypes.STRING
    },
    vendor_tax_type: {
        type: DataTypes.STRING
    }
}, {
    freezeTableName: true
})

PurchaseDownPayment.belongsTo(PurchaseDownPaymentGroup, {onDelete: 'cascade'})
export default PurchaseDownPayment;