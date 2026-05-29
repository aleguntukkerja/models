import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseInvoiceGroup from "./PurchaseInvoiceGroup.js";

const markPurchaseInvoice = db.define('mark_purchase_invoice',{
    type : {
        type : DataTypes.INTEGER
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

markPurchaseInvoice.belongsTo(PurchaseInvoiceGroup,{ onDelete : 'cascade'});
PurchaseInvoiceGroup.hasMany(markPurchaseInvoice);
export default markPurchaseInvoice;