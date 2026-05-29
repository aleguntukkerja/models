import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import GroupAutomatic from "./GroupAutomatic.js";

const discountInvoice = db.define('discount_invoice',{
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

discountInvoice.belongsTo(GroupAutomatic);
GroupAutomatic.hasMany(discountInvoice)
export default discountInvoice;