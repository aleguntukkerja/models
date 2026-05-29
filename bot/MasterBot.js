import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import Customer from "../customer/Customer.js";
import RoleBot from "../RoleBot.js";
import Users from "../UserModel.js";

const { dataType } = Sequelize;

const MasterBot  = db.define('master_bot',{
    user_id : { 
        type :  DataTypes.INTEGER
    },
    name : {
        type :  DataTypes.STRING
    },
    id_account : {
        type :  DataTypes.STRING
    },
    password : {
        type :  DataTypes.STRING
    },
    is_status : {
        type :  DataTypes.INTEGER
    },
    is_suspend : {
        type :  DataTypes.INTEGER
    },
    deleted_at : {
        type :  DataTypes.DATE
    },
},{
    freezeTableName : true
});

MasterBot.belongsTo(Users,{ foreignKey : 'user_id'});
MasterBot.hasMany(RoleBot,{foreignKey : 'bot_id'});
RoleBot.hasMany(MasterBot);
// Autonumber.belongsTo(MasterBot);
Customer.belongsTo(MasterBot)
// MasterBot.hasMany(AolHasBot,{foreignKey : 'masterBotId'});
export default MasterBot; 