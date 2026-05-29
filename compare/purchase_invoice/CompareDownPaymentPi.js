import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPi from "./CompareTransPi.js";

const CompareDownPaymentPi = db.define('compare_down_payment_pi',{
    downPaymentInvoiceNumberA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    downPaymentInvoiceNumberB : {
        type : DataTypes.STRING
    },
    checkedB : {
        type : DataTypes.BOOLEAN
    },
    isMismatch : {
        type : DataTypes.TINYINT
    },
    markAs : {
        type : DataTypes.BOOLEAN
    },
    aolIdA : {
        type : DataTypes.INTEGER
    },
    aolIdB : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

CompareDownPaymentPi.belongsTo(CompareTransPi,{ onDelete : 'cascade'});
CompareTransPi.hasMany(CompareDownPaymentPi);
export default CompareDownPaymentPi;
