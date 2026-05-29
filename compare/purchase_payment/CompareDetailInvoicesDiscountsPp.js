import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareDetailInvoicesPp from "./CompareDetailInvoicesPp";

const CompareDetailInvoicesDiscountsPp = db.define('compare_detail_invoices_discounts_pp',{
    discountAccountA : {
        type : DataTypes.STRING
    },
    discountAccountNameA : {
        type : DataTypes.STRING
    },
    discountValueA : {
        type : DataTypes.STRING
    },
    discountDepartmentA : {
        type : DataTypes.STRING
    },
    discountProjectNoA : {
        type : DataTypes.STRING
    },
    discountAccountB : {
        type : DataTypes.STRING
    },
    discountAccountNameB : {
        type : DataTypes.STRING
    },
    discountValueB : {
        type : DataTypes.STRING
    },
    discountDepartmentB : {
        type : DataTypes.STRING
    },
    discountProjectNoB : {
        type : DataTypes.STRING
    },
    isMismatchDiscountAccount : {
        type : DataTypes.STRING
    },
    isMismatchDiscountAccountName : {
        type : DataTypes.STRING
    },
    isMismatchDiscountValue : {
        type : DataTypes.STRING
    },
    isMismatchDiscountDepartment : {
        type : DataTypes.STRING
    },
    isMismatchDiscountProjectNo : {
        type : DataTypes.STRING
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

CompareDetailInvoicesDiscountsPp.belongsTo(CompareDetailInvoicesPp,{ onDelete : 'cascade'});
CompareDetailInvoicesPp.hasMany(CompareDetailInvoicesDiscountsPp);
export default CompareDetailInvoicesDiscountsPp;
