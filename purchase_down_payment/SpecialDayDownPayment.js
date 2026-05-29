import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import PurchaseDownPaymentGroup from "./PurchaseDownPaymentGroup.js";

const SpecialDayPurchaseDownPayment = db.define('special_day_purchase_down_payment',{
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

SpecialDayPurchaseDownPayment.belongsTo(PurchaseDownPaymentGroup);
export default SpecialDayPurchaseDownPayment;