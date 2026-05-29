import { DataTypes } from "sequelize";
import db from "../../config/Database.js";

const AolSession = db.define('aol_session',{
    user_id : {
        type : DataTypes.INTEGER
    },
    client_id : {
        type : DataTypes.STRING
    },
    client_secret : {
        type : DataTypes.STRING 
    },
    host : {
        type : DataTypes.STRING
    },
    access_token : {
        type : DataTypes.STRING
    },
    refresh_token : {
        type : DataTypes.STRING
    },
    scope : {
        type : DataTypes.TEXT
    },
    name : {
        type : DataTypes.STRING
    },
    email : {
        type : DataTypes.STRING
    },
    db_id : {
        type : DataTypes.INTEGER
    },
    db_session : {
        type : DataTypes.STRING
    },
    db_alias : {
        type : DataTypes.TEXT
    },
    list_db_id : {
        type : DataTypes.TEXT
    },
    list_db_alias : {
        type : DataTypes.STRING
    },
    delete : {
        type : DataTypes.INTEGER
    },
    companyInformationId : {
        type : DataTypes.INTEGER
    },
    is_db_suspended : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});

export default AolSession;