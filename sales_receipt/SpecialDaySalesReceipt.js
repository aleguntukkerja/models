import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesReceiptGroupAutomatic from "./SalesReceiptGroupAutomatic.js";

const SpecialDaySalesReceipt = db.define('special_day_sales_receipt',{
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

SpecialDaySalesReceipt.belongsTo(SalesReceiptGroupAutomatic, { onDelete : 'cascade'});
export default SpecialDaySalesReceipt;