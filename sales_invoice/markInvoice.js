import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import GroupAutomatic from "./GroupAutomatic.js";
import Order_Group from "./OrderGroup.js";

const markInvoice = db.define('mark_invoice',{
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

markInvoice.belongsTo(GroupAutomatic);
GroupAutomatic.hasMany(markInvoice);
export default markInvoice;