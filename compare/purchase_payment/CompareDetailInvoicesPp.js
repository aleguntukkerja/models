import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareTransPp from "./CompareTransPp.js";

const CompareDetailInvoicesPp = db.define('compare_detail_invoices_pp',{
    piInvoiceNoA : {
        type : DataTypes.STRING
    },
    checkedA : {
        type : DataTypes.BOOLEAN
    },
    piInvoiceNoB : {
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
})

CompareDetailInvoicesPp.belongsTo(CompareTransPp,{ onDelete : 'cascade'});
CompareTransPp.hasMany(CompareDetailInvoicesPp);
export default CompareDetailInvoicesPp;
