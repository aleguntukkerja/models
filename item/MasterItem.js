import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";

const MasterItem = db.define('master_item',{
    code  : {
        type : DataTypes.STRING
    },
    db_from_id : {
        type : DataTypes.INTEGER
    },
    db_from : {
        type : DataTypes.STRING
    },
    user_from : {
        type : DataTypes.STRING
    },
    user_from_id : {
        type : DataTypes.INTEGER
    },
    db_to_id : {
        type : DataTypes.INTEGER
    },
    db_to : {
        type : DataTypes.STRING
    },
    user_to : {
        type : DataTypes.STRING
    },
    user_to_id : {
        type : DataTypes.INTEGER
    },
    total_item : {
        type : DataTypes.INTEGER
    },
    is_status : {
        type : DataTypes.INTEGER
    },
    has_bot_from : {
        type : DataTypes.INTEGER
    },
    has_bot_to : {
        type : DataTypes.INTEGER
    },
    error_message : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});

MasterItem.belongsTo(CompanyInformation);

export default MasterItem;