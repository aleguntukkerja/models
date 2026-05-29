import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import BillOfMaterialGroup from "./BillOfMaterialGroup.js";

const SpecialDayBillOfMaterial = db.define('special_day_bill_of_material',{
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

SpecialDayBillOfMaterial.belongsTo(BillOfMaterialGroup);
export default SpecialDayBillOfMaterial;