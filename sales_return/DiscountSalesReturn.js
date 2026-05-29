import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import SalesReturnGroup from "./SalesReturnGroup.js";

const DiscountSalesReturn = db.define('discount_sales_return',{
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

DiscountSalesReturn.belongsTo(SalesReturnGroup);
SalesReturnGroup.hasMany(DiscountSalesReturn)
export default DiscountSalesReturn; 