import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import MasterBankItem from "./MasterBankItem.js";
import AolHasBot from "../bot/AolHasBot.js";

const MasterBank = db.define('master_bank',{
    code : {
        type : DataTypes.STRING
    },
    db_from_id : {
        type : DataTypes.INTEGER
    },
    db_from : {
        type : DataTypes.STRING
    },
    user_from_id : {
        type : DataTypes.INTEGER
    },
    user_from : {
        type : DataTypes.STRING
    },
    has_bot_from : {
        type : DataTypes.INTEGER
    },
    db_to_id : {
        type : DataTypes.INTEGER
    },
    db_to : {
        type : DataTypes.STRING
    },
    user_to_id : {
        type : DataTypes.INTEGER
    },
    user_to : {
        type : DataTypes.STRING
    },
    has_bot_to : {
        type : DataTypes.INTEGER
    },
    
    db_sync : {
        type :  DataTypes.STRING
    },
    is_status : {
        type :  DataTypes.INTEGER
    },
    error_message : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

MasterBank.belongsTo(CompanyInformation,{ onDelete : 'cascade'})
MasterBank.belongsTo(AolHasBot,{ foreignKey : {
    name : 'has_bot_from',
    allowNull: true
}});
MasterBank.belongsTo(AolHasBot,{ foreignKey : {
    name : 'has_bot_to',
    allowNull: true
}});
MasterBank.hasMany(MasterBankItem , { onDelete : 'cascade'}); 
export default MasterBank