import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const CreditAccount = db.define('credit_account',{
    fullname : {
        type : DataTypes.STRING
    },
    card_number : {
        type : DataTypes.STRING
    },
    card_type : {
        type : DataTypes.STRING
    },
    expire_date : {
        type : DataTypes.STRING
    },
    month : {
        type : DataTypes.STRING
    },
    year : {
        type : DataTypes.INTEGER
    },
    cvv : {
        type : DataTypes.INTEGER
    },
    status : {
        type : DataTypes.BOOLEAN
    }
    
},{
    freezeTableName : true
});

CreditAccount.belongsTo(CompanyInformation);

export default CreditAccount;