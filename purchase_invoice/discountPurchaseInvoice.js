import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseInvoiceGroup from "./PurchaseInvoiceGroup.js";
const discountPurchaseInvoice = db.define('discount_purchase_invoice',{
    type : {
        type : DataTypes.STRING
    },
    currency : {
        type : DataTypes.STRING
    },
    discount_type : {
        type : DataTypes.STRING
    },
    value : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

discountPurchaseInvoice.belongsTo(PurchaseInvoiceGroup);
PurchaseInvoiceGroup.hasMany(discountPurchaseInvoice);
export default discountPurchaseInvoice;