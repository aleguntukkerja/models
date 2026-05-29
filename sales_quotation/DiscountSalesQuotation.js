import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import SalesQuotationGroup from "./SalesQuotationGroup.js";

const DiscountSalesQuotation = db.define('discount_sales_quotation',{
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

DiscountSalesQuotation.belongsTo(SalesQuotationGroup);
SalesQuotationGroup.hasMany(DiscountSalesQuotation)
export default DiscountSalesQuotation;