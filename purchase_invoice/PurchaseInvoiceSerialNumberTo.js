import {DataTypes} from "sequelize";
import db from "../../config/Database.js";

const PurchaseInvoiceSerialNumberTo = db.define('pi_item_serialnumbers_to', {
    _status: {
        type: DataTypes.STRING
    },
    expiredDate: {
        type: DataTypes.STRING
    },
    aol_id: {
        type: DataTypes.INTEGER
    },
    quantity: {
        type: DataTypes.STRING
    },
    serialNumberNo: {
        type: DataTypes.STRING
    }
}, {
    freezeTableName: true
});


export default PurchaseInvoiceSerialNumberTo;