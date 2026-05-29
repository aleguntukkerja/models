import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import PurchaseReturnGroup from "./PurchaseReturnGroup.js";

const MarkSalesPurchaseReturn = db.define('mark_purchase_return',{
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

MarkSalesPurchaseReturn.belongsTo(PurchaseReturnGroup);
export default MarkSalesPurchaseReturn; 