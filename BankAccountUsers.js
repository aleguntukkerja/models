import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const BankAccount = db.define('bank_account',{
    fullname : {
        type : DataTypes.STRING
    },
    bank_name : {
        type : DataTypes.STRING
    },
    code : {
        type : DataTypes.INTEGER
    },
    logo : {
        type : DataTypes.STRING
    },
    account_number : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

BankAccount.belongsTo(CompanyInformation);

export default BankAccount;