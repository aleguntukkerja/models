import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import ManufactureOrderGroup from "./ManufactureOrderGroup.js";

const SpecialDayManufactureOrder = db.define('special_day_manufacture_order',{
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

SpecialDayManufactureOrder.belongsTo(ManufactureOrderGroup);
export default SpecialDayManufactureOrder;