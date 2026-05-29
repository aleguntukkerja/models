import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import WorkOrderGroup from "./WorkOrderGroup.js";

const SpecialDayWorkOrder = db.define('special_day_work_order',{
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

SpecialDayWorkOrder.belongsTo(WorkOrderGroup);
export default SpecialDayWorkOrder;