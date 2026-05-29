import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import PurchaseInvoiceGroup from "./PurchaseInvoiceGroup.js";

const SpecialDayPurchaseInvoice = db.define('special_day_purchase_invoice',{
    name_day : {
        type : DataTypes.STRING
    },
    date_day : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SpecialDayPurchaseInvoice.belongsTo(PurchaseInvoiceGroup);
export default SpecialDayPurchaseInvoice;