import { DataTypes, Sequelize } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";   
import Role from "./Role.js";
import UsersRole from "./UsersRole.js";
import AolSession from "./bot/AolSession.js"


const { dataType } = Sequelize; 

const Users  = db.define('users',{ 
    name : {
        type : DataTypes.STRING, 
        allowNull:true
    },
    image_path : {
        type : DataTypes.TEXT, 
        allowNull:true
    },
    email : { 
        type :  DataTypes.STRING,
        allowNull:false
    },
    verifiedAt : {
        type :  DataTypes.DATE,
        allowNull:true
    },
    address : {
        type :  DataTypes.STRING,
        allowNull:true
    },
    detail_address : {
        type :  DataTypes.STRING,
        allowNull:true
    },
    mobile_number : {
        type :  DataTypes.STRING,
        allowNull:true
    },  
    status : {
        type :  DataTypes.STRING,
        allowNull:true,
        defaultValue : 0
    },
    request_status : {
        type :  DataTypes.STRING
    },
    ip_location : {
        type : DataTypes.STRING
    },
    browser : {
        type : DataTypes.TEXT
    },  
    password : {
        type :  DataTypes.STRING
    },
    refresh_token : {
        type :  DataTypes.TEXT
    },
    access_token : {
        type :  DataTypes.TEXT
    },
    access_company : {
        type :  DataTypes.STRING
    },
    access_aol_token : {
        type :  DataTypes.STRING
    },
    session_aol : {
        type :  DataTypes.STRING
    },
    is_google : {
        type :  DataTypes.BOOLEAN
    },
    usersRoleId : {
        type : DataTypes.INTEGER
    },
    is_admin : {
        type : DataTypes.BOOLEAN
    },
    reset_token_expired : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

Users.hasOne(CompanyInformation,{foreignKey : 'user_id'});

Users.belongsTo(UsersRole,{foreignKey : 'usersRoleId'});

UsersRole.belongsTo(Users,{ foreignKey : 'user_id'});
UsersRole.belongsTo(Role,{ foreignKey : 'role_id'});
Users.hasMany(AolSession,{foreignKey : 'user_id'});
Users.hasMany(Role,{ foreignKey : 'user_id'});

export default Users;