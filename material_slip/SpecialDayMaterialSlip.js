import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import MaterialSlipGroup from "./MaterialSlipGroup.js";

const SpecialDayMaterialSlip = db.define('special_day_material_slip',{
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

SpecialDayMaterialSlip.belongsTo(MaterialSlipGroup);
export default SpecialDayMaterialSlip;