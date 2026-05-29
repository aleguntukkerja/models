import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import SalesOrderGroup from "./SalesOrderGroup.js";

const MarkSalesOrder = db.define('mark_sales_order',{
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

MarkSalesOrder.belongsTo(SalesOrderGroup);
export default MarkSalesOrder;