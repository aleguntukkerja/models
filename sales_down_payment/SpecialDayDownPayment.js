import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import SalesDownPaymentGroup from "./SalesDownPaymentGroup.js";

const SpecialDayDownPayment = db.define('special_day_down_payment',{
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

SpecialDayDownPayment.belongsTo(SalesDownPaymentGroup);
export default SpecialDayDownPayment;