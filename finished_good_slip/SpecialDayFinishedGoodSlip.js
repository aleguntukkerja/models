import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import FinishedGoodSlipGroup from "./FinishedGoodSlipGroup.js";

const SpecialDayFinishedGoodSlip = db.define('special_day_finished_good_slip',{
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

SpecialDayFinishedGoodSlip.belongsTo(FinishedGoodSlipGroup);
export default SpecialDayFinishedGoodSlip;