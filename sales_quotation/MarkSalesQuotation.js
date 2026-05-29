import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import SalesQuotationGroup from "./SalesQuotationGroup.js";

const MarkSalesQuotation = db.define('mark_sales_quotation',{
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

MarkSalesQuotation.belongsTo(SalesQuotationGroup);
export default MarkSalesQuotation;