import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import AutonumberItem from "./AutonumberItem.js";
import CompanyInformation from "../CompanyInformation.js";
import AolHasBot from "../bot/AolHasBot.js";

const Autonumber  = db.define('autonumber',{
    code : {
        type : DataTypes.STRING
    },
    aolSessionId : {
        type : DataTypes.INTEGER
    },
    db_alias : {
        type : DataTypes.STRING
    },
    db_sync : {
        type :  DataTypes.STRING
    },
    is_status : {
        type :  DataTypes.INTEGER
    },
    error_message : {
        type :  DataTypes.STRING
    },
},{
    freezeTableName : true
});


Autonumber.hasMany(AutonumberItem,{ foreignKey : 'autonumber_id'});
Autonumber.belongsTo(CompanyInformation);
Autonumber.belongsTo(AolHasBot);

export default Autonumber;