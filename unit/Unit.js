import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import AolSession from "../bot/AolSession.js";
import UnitItem from "./UnitItem.js"

const { dataType } = Sequelize;


const Unit  = db.define('unit',{
    code : {
        type : DataTypes.STRING
    },
    company_id : {
        type : DataTypes.INTEGER
    },
    db_from : {
        type :  DataTypes.STRING
    },
    db_from_id : {
        type :  DataTypes.INTEGER
    },
    bot_from : {
        type : DataTypes.INTEGER
    },
    aolHasBot_from : {
        type : DataTypes.INTEGER
    },
    db_to : {
        type :  DataTypes.STRING
    },
    db_to_id : {
        type :  DataTypes.INTEGER
    },
    bot_to : {
        type : DataTypes.INTEGER
    },
    aolHasBot_to : {
        type : DataTypes.INTEGER
    },
    is_status : {
        type :  DataTypes.INTEGER
    },
    createdAt : {
        type : DataTypes.DATE
    },
    db_sync : {
        type : DataTypes.INTEGER
    },
    error_message : {
        type : DataTypes.TEXT('long')
    }

},{
    freezeTableName : true
});

Unit.belongsTo(AolSession);
Unit.hasMany(UnitItem,{ foreignKey : 'unit_id'});

export default Unit;