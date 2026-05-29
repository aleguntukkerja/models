import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesQuotationGroup from "./SalesQuotationGroup.js";

const SpecialDaySalesQuotation = db.define('special_day_sales_quotation',{
    name_day : {
        type : DataTypes.STRING
    },
    date_day : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SpecialDaySalesQuotation.belongsTo(SalesQuotationGroup);
export default SpecialDaySalesQuotation;