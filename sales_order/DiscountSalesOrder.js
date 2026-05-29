import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import SalesOrderGroup from "./SalesOrderGroup.js";

const DiscountSalesOrder = db.define('discount_sales_order',{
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

DiscountSalesOrder.belongsTo(SalesOrderGroup);
SalesOrderGroup.hasMany(DiscountSalesOrder)
export default DiscountSalesOrder;