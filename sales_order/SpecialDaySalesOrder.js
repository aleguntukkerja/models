import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesOrderGroup from "./SalesOrderGroup.js";
 
const SpecialDaySalesOrder = db.define('special_day_sales_order',{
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

SpecialDaySalesOrder.belongsTo(SalesOrderGroup,{onDelete : 'cascade'});
SalesOrderGroup.hasMany(SpecialDaySalesOrder);
export default SpecialDaySalesOrder;