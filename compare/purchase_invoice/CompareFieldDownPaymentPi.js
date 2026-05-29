import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareDownPaymentPi from "./CompareDownPaymentPi.js";

const CompareFieldDownPaymentPi = db.define('compare_field_down_payment_pi',{
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    valueA : {
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

CompareFieldDownPaymentPi.belongsTo(CompareDownPaymentPi,{ onDelete : 'cascade'});
CompareDownPaymentPi.hasMany(CompareFieldDownPaymentPi);
export default CompareFieldDownPaymentPi;
