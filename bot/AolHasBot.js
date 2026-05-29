import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import AolSession from "./AolSession.js";
import MasterBot from "./MasterBot.js";

const AolHasBot = db.define('aol_has_bot',{
    host : {
        type : DataTypes.STRING
    },
    is_default : { 
        type : DataTypes.INTEGER
    },
    status : { 
        type : DataTypes.INTEGER
    },
    access_token :{
        type : DataTypes.STRING
    },
    refresh_token : {
        type : DataTypes.STRING
    },
    session : {
        type : DataTypes.STRING
    },
    db_id : {
        type : DataTypes.INTEGER
    },
    db_alias : {
        type : DataTypes.TEXT
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    tokenCreatedAt : {
        type : DataTypes.DATE
    },
    account_name : {
        type : DataTypes.STRING
    },
    account_email : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});


AolHasBot.belongsTo(AolSession);
AolSession.hasMany(AolHasBot);
AolHasBot.belongsTo(MasterBot);
MasterBot.hasOne(AolHasBot);


export default AolHasBot; 